// handlers_verify_code.go — verifikasi Kode Pengawas sebelum mulai ujian.
// Mengembalikan identitas peserta + ringkasan ujian tanpa membuat attempt atau
// memulai timer; startExam tetap dipanggil saat peserta menekan Mulai Ujian.
package exams

import (
	"net/http"
	"time"

	"nilayku/backend/internal/ctxinfo"
	"nilayku/backend/internal/httpx"

	"github.com/jackc/pgx/v5"
)

type supervisorCodeReq struct {
	Token string `json:"token" validate:"required,min=4,max=12"`
}

type verifyStudentView struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	NIS         string `json:"nis"`
	Username    string `json:"username"`
	StudentCode string `json:"student_code"`
	Gender      string `json:"gender"`
	ClassID     string `json:"class_id"`
	ClassName   string `json:"class_name"`
	PhotoURL    string `json:"photo_url"`
	BirthPlace  string `json:"birth_place"`
	BirthDate   string `json:"birth_date"`
	SchoolName  string `json:"school_name"`
}

type verifyExamView struct {
	ID                 string    `json:"id"`
	Name               string    `json:"name"`
	SubjectName        string    `json:"subject_name"`
	ExamCode           string    `json:"exam_code"`
	OpenAt             time.Time `json:"open_at"`
	CloseAt            time.Time `json:"close_at"`
	DurationMinutes    int       `json:"duration_minutes"`
	MaxAttempts        int       `json:"max_attempts"`
	AttemptsUsed       int       `json:"attempts_used"`
	ActiveAttemptID    *string   `json:"active_attempt_id"`
	Paused             bool      `json:"paused"`
	RequireAllAnswered bool      `json:"require_all_answered"`
	FreeNavigation     bool      `json:"free_navigation"`
	QuestionCount      int       `json:"question_count"`
	TotalPoints        float64   `json:"total_points"`
}

type verifySupervisorCodeResp struct {
	Student verifyStudentView `json:"student"`
	Exam    verifyExamView    `json:"exam"`
	Rules   examRulesView     `json:"rules"`
	Resume  bool              `json:"resume"`
}

func rulesForAntiCheat(ac AntiCheat) examRulesView {
	return examRulesView{
		AntiCheatEnabled:  ac.Enabled,
		ToleranceSeconds:  ac.ToleranceSeconds,
		PenaltyPoints:     ac.PenaltyPoints,
		MaxPenalty:        ac.MaxPenalty,
		FlagThreshold:     ac.FlagThreshold,
		AutoSubmit:        ac.AutoSubmit,
		CameraEnabled:     ac.CameraEnabled,
		CameraRequired:    ac.CameraMode == "wajib",
		SnapshotMinS:      ac.SnapshotMinS,
		SnapshotMaxS:      ac.SnapshotMaxS,
		RequireAndroidApp: ac.RequireAndroidApp,
	}
}

// verifySupervisorCode POST /student/exams/{examID}/verify-supervisor-code
func (m *Module) verifySupervisorCode(w http.ResponseWriter, r *http.Request) {
	tenantID, okT := m.tenant(w, r)
	if !okT {
		return
	}
	examID, err := urlUUID(r, "examID")
	if err != nil {
		httpx.Error(w, err)
		return
	}
	var req supervisorCodeReq
	if !m.decode(w, r, &req) {
		return
	}
	sid := ctxinfo.StudentID(r.Context())
	if sid == "" {
		httpx.Error(w, httpx.ErrUnauthorized)
		return
	}
	ctx := r.Context()
	var out verifySupervisorCodeResp
	err = m.a.DB.WithTenant(ctx, tenantID, func(tx pgx.Tx) error {
		out = verifySupervisorCodeResp{}
		now := nowTS()
		e, err := loadExam(ctx, tx, examID)
		if err != nil {
			return err
		}
		if e.Status != "published" {
			return httpx.NewErr(http.StatusForbidden, "NOT_OPEN", "Ujian tidak sedang terbuka")
		}
		if !e.TokenActive || normalizeToken(e.Token) != normalizeToken(req.Token) {
			return httpx.NewErr(http.StatusForbidden, "TOKEN_INVALID", "Kode Pengawas salah atau sudah dinonaktifkan")
		}
		if e.Paused {
			return httpx.NewErr(http.StatusConflict, "EXAM_PAUSED", "Ujian dijeda pengawas; tunggu instruksi")
		}
		if now.Before(e.OpenAt) {
			return httpx.NewErr(http.StatusForbidden, "NOT_OPEN", "Ujian belum dibuka")
		}
		if now.After(e.CloseAt) {
			return httpx.NewErr(http.StatusForbidden, "EXAM_CLOSED", "Waktu ujian sudah ditutup")
		}
		ac := e.antiCheat()
		if err := ensureAndroidDeviceGate(ctx, tx, ac, sid, r); err != nil {
			return err
		}

		var stu verifyStudentView
		var isGuest bool
		var classID *string
		if err := tx.QueryRow(ctx, `
			SELECT s.id::text, s.name, COALESCE(s.nis,''), COALESCE(s.username,''),
			       s.student_code, s.gender, s.is_guest, s.class_id::text,
			       COALESCE(c.name,''), COALESCE(s.photo_url,''),
			       COALESCE(s.birth_place,''), COALESCE(to_char(s.birth_date,'YYYY-MM-DD'),''),
			       COALESCE(t.name,'')
			FROM students s
			LEFT JOIN classes c ON c.id = s.class_id
			LEFT JOIN tenants t ON t.id = s.tenant_id
			WHERE s.id=$1 AND s.status='active'`, sid).
			Scan(&stu.ID, &stu.Name, &stu.NIS, &stu.Username,
				&stu.StudentCode, &stu.Gender, &isGuest, &classID, &stu.ClassName,
				&stu.PhotoURL, &stu.BirthPlace, &stu.BirthDate, &stu.SchoolName); err != nil {
			if err == pgx.ErrNoRows {
				return httpx.NewErr(http.StatusForbidden, "FORBIDDEN", "Peserta tidak aktif")
			}
			return err
		}
		if classID != nil {
			stu.ClassID = *classID
		}
		if err := ensureStudentExamLoginAndAssignment(ctx, tx, e, sid, classID, isGuest); err != nil {
			return err
		}

		maxEff := e.MaxAttempts
		var override *int
		err = tx.QueryRow(ctx, `
			SELECT attempts_override FROM exam_participants
			WHERE exam_id=$1 AND student_id=$2`, examID, sid).Scan(&override)
		if err != nil && err != pgx.ErrNoRows {
			return err
		}
		if override != nil {
			maxEff = *override
		}
		var attemptsUsed int
		if err := tx.QueryRow(ctx, `
			SELECT COUNT(1) FROM attempts WHERE exam_id=$1 AND student_id=$2`,
			examID, sid).Scan(&attemptsUsed); err != nil {
			return err
		}
		var activeID *string
		var activeStatus string
		err = tx.QueryRow(ctx, `
			SELECT id::text, status FROM attempts
			WHERE exam_id=$1 AND student_id=$2 AND status IN ('in_progress','pending_sync')
			ORDER BY attempt_no DESC LIMIT 1`, examID, sid).Scan(&activeID, &activeStatus)
		if err != nil && err != pgx.ErrNoRows {
			return err
		}
		if activeID != nil {
			if err := resumeAttemptStatusError(activeStatus); err != nil {
				return err
			}
		} else if attemptsUsed >= maxEff {
			return httpx.NewErr(http.StatusConflict, "ATTEMPT_LIMIT",
				"Jumlah pengerjaan sudah habis untuk ujian ini")
		}

		out = verifySupervisorCodeResp{
			Student: stu,
			Exam: verifyExamView{
				ID: e.ID, Name: e.Name, SubjectName: e.SubjectName, ExamCode: e.ExamCode,
				OpenAt: e.OpenAt, CloseAt: e.CloseAt, DurationMinutes: e.DurationMinutes,
				MaxAttempts: maxEff, AttemptsUsed: attemptsUsed, ActiveAttemptID: activeID,
				Paused: e.Paused, RequireAllAnswered: e.RequireAllAnswered,
				FreeNavigation: e.FreeNavigation,
			},
			Rules:  rulesForAntiCheat(ac),
			Resume: activeID != nil,
		}
		if e.QuestionSetVersionID != "" {
			if err := tx.QueryRow(ctx, `
				SELECT COUNT(1), COALESCE(SUM(points),0) FROM questions WHERE set_version_id=$1`,
				e.QuestionSetVersionID).Scan(&out.Exam.QuestionCount, &out.Exam.TotalPoints); err != nil {
				return err
			}
		}
		return nil
	})
	if err != nil {
		httpx.Error(w, err)
		return
	}
	ok(w, out)
}
