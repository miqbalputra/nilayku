// handlers_student_profile.go — profil peserta untuk halaman identitas siswa.
// Hanya mengembalikan field identitas yang aman ditampilkan ke siswa sendiri;
// email/nomor HP tidak pernah ikut dikirim.
package exams

import (
	"context"
	"net/http"

	"nilayku/backend/internal/ctxinfo"
	"nilayku/backend/internal/httpx"

	"github.com/jackc/pgx/v5"
)

type studentProfileView struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Username    string `json:"username"`
	NIS         string `json:"nis"`
	StudentCode string `json:"student_code"`
	Gender      string `json:"gender"`
	ClassID     string `json:"class_id"`
	ClassName   string `json:"class_name"`
	PhotoURL    string `json:"photo_url"`
	BirthPlace  string `json:"birth_place"`
	BirthDate   string `json:"birth_date"`
	SchoolName  string `json:"school_name"`
	IsGuest     bool   `json:"is_guest"`
}

func (m *Module) myProfile(w http.ResponseWriter, r *http.Request) {
	tenantID, okT := m.tenant(w, r)
	if !okT {
		return
	}
	sid := ctxinfo.StudentID(r.Context())
	if sid == "" {
		httpx.Error(w, httpx.ErrUnauthorized)
		return
	}
	var out studentProfileView
	err := m.a.DB.WithTenant(r.Context(), tenantID, func(tx pgx.Tx) error {
		return scanStudentProfile(r.Context(), tx, sid, &out)
	})
	if err != nil {
		if err == pgx.ErrNoRows {
			httpx.Error(w, httpx.NewErr(http.StatusForbidden, "FORBIDDEN", "Peserta tidak aktif"))
			return
		}
		httpx.Error(w, err)
		return
	}
	ok(w, out)
}

func scanStudentProfile(ctx context.Context, tx pgx.Tx, sid string, out *studentProfileView) error {
	return tx.QueryRow(ctx, `
		SELECT s.id::text, s.name, COALESCE(s.username,''), COALESCE(s.nis,''),
		       s.student_code, s.gender, COALESCE(s.class_id::text,''),
		       COALESCE(c.name,''), COALESCE(s.photo_url,''),
		       COALESCE(s.birth_place,''), COALESCE(to_char(s.birth_date,'YYYY-MM-DD'),''),
		       COALESCE(t.name,''), s.is_guest
		FROM students s
		LEFT JOIN classes c ON c.id = s.class_id
		LEFT JOIN tenants t ON t.id = s.tenant_id
		WHERE s.id=$1 AND s.status='active'`, sid).
		Scan(&out.ID, &out.Name, &out.Username, &out.NIS, &out.StudentCode,
			&out.Gender, &out.ClassID, &out.ClassName, &out.PhotoURL,
			&out.BirthPlace, &out.BirthDate, &out.SchoolName, &out.IsGuest)
}
