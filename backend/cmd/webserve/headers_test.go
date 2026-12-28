package main

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestSecurityHeadersIncludeCSPAndHSTS(t *testing.T) {
	handler := securityHeaders(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusOK)
	}))
	rr := httptest.NewRecorder()
	handler.ServeHTTP(rr, httptest.NewRequest(http.MethodGet, "/", nil))

	csp := rr.Header().Get("Content-Security-Policy")
	for _, want := range []string{
		"default-src 'self'", "script-src 'self'", "frame-ancestors 'none'",
		"worker-src 'self' blob:", "object-src 'none'", "frame-src 'none'",
		"connect-src 'self'", "img-src 'self' data: blob:",
	} {
		if !strings.Contains(csp, want) {
			t.Fatalf("CSP tidak memuat %q: %s", want, csp)
		}
	}
	if strings.Contains(csp, "script-src 'self' 'unsafe-inline'") {
		t.Fatalf("CSP tidak boleh mengizinkan inline script: %s", csp)
	}
	if got := rr.Header().Get("Strict-Transport-Security"); !strings.Contains(got, "max-age=31536000") {
		t.Fatalf("HSTS tidak diset: %q", got)
	}
	for header, want := range map[string]string{
		"X-Content-Type-Options":            "nosniff",
		"X-Permitted-Cross-Domain-Policies": "none",
		"Cross-Origin-Opener-Policy":        "same-origin",
		"Cross-Origin-Resource-Policy":      "same-origin",
	} {
		if got := rr.Header().Get(header); got != want {
			t.Fatalf("%s=%q, mau %q", header, got, want)
		}
	}
}
