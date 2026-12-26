package db

import (
	"strings"
	"testing"
)

func TestBootstrapIdentityComparesSingleEffectiveEndpoints(t *testing.T) {
	admin := "postgres://nilayku:admin-secret-123@db1.example:1111/nilayku?sslmode=require"
	app := "postgres://nilayku_app:app-secret-123@db1.example:1111/nilayku?sslmode=disable"
	if _, err := parseAppBootstrapConfig(admin, app); err != nil {
		t.Fatalf("endpoint efektif yang sama harus diterima: %v", err)
	}
	for _, tc := range []struct {
		name string
		app  string
		want string
	}{
		{name: "host", app: "postgres://nilayku_app:app-secret-123@db2.example:1111/nilayku?sslmode=disable", want: "endpoint"},
		{name: "port", app: "postgres://nilayku_app:app-secret-123@db1.example:1112/nilayku?sslmode=disable", want: "endpoint"},
		{name: "database", app: "postgres://nilayku_app:app-secret-123@db1.example:1111/other?sslmode=disable", want: "database"},
		{name: "fallback", app: "postgres://nilayku_app:app-secret-123@db1.example:1111,db2.example:1111/nilayku?sslmode=disable", want: "host"},
		{name: "query override", app: "postgres://nilayku_app:app-secret-123@db1.example:1111/nilayku?sslmode=disable&host=127.0.0.1", want: "host"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			if _, err := parseAppBootstrapConfig(admin, tc.app); err == nil || !strings.Contains(err.Error(), tc.want) {
				t.Fatalf("mismatch %s harus ditolak dengan error memuat %q: %v", tc.name, tc.want, err)
			}
		})
	}
	multiAdmin := "postgres://nilayku:admin-secret-123@db1.example:1111,db2.example:1111/nilayku?sslmode=require"
	if _, err := parseAppBootstrapConfig(multiAdmin, app); err == nil {
		t.Fatal("fallback Admin harus ditolak sebelum bootstrap/dial")
	}
}

func TestBootstrapIdentitySupportsUnixSocketWithoutAuthorityDifferential(t *testing.T) {
	admin := "postgres://nilayku:admin-secret-123@%2Ftmp%2Fnilayku.sock:5432/nilayku?sslmode=disable"
	app := "postgres://nilayku_app:app-secret-123@%2Ftmp%2Fnilayku.sock:5432/nilayku?sslmode=disable"
	cfg, err := parseAppBootstrapConfig(admin, app)
	if err != nil {
		t.Fatalf("Unix socket yang sama harus diterima: %v", err)
	}
	if len(cfg.admin.endpoints) != 1 || cfg.admin.endpoints[0].network != "unix" || cfg.admin.endpoints[0].host != "/tmp/nilayku.sock" {
		t.Fatalf("endpoint socket efektif tidak sesuai: %+v", cfg.admin.endpoints)
	}
}
