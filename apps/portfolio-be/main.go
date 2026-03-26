package main

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/joho/godotenv"
	"github.com/labstack/echo/v5"
	"github.com/minio/minio-go/v7"
	"github.com/minio/minio-go/v7/pkg/credentials"
)

// --- MODELS ---
type ProjectAsset struct {
	ID        int    `json:"id"`
	Type      string `json:"type"`
	Path      string `json:"path"`
	Alt       string `json:"alt"`
	Caption   string `json:"caption"`
	Order     int    `json:"order"`
	IsPreview bool   `json:"is_preview"`
}

type ProjectPreview struct {
	Path string `json:"path"`
	Alt  string `json:"alt"`
}

type Project struct {
	ID              string          `json:"id"`
	Slug            string          `json:"slug"`
	Title           string          `json:"title"`
	Category        string          `json:"category"`
	YearRange       string          `json:"year_range"`
	Summary         string          `json:"summary"`
	Description     string          `json:"description,omitempty"`
	LongDescription string          `json:"long_description,omitempty"`
	TechStack       []string        `json:"tech_stack"`
	IsPublished     bool            `json:"is_published"`
	SortOrder       int             `json:"sort_order"`
	CreatedAt       time.Time       `json:"created_at"`
	UpdatedAt       time.Time       `json:"updated_at"`
	Preview         *ProjectPreview `json:"preview"`
	Assets          []ProjectAsset  `json:"assets"`
}

type SiteConfig struct {
	Settings map[string]string    `json:"settings"`
	Assets   map[string]SiteAsset `json:"assets"`
	Skills   []SkillCategory      `json:"skills"`
}

type SiteAsset struct {
	Src       string    `json:"src"`
	Alt       string    `json:"alt"`
	UpdatedAt time.Time `json:"updated_at"`
}

type SkillCategory struct {
	Category string   `json:"category"`
	Items    []string `json:"items"`
}

var dbPool *pgxpool.Pool
var minioClient *minio.Client

func main() {
	// --- SMART ENV LOAD ---
	if _, err := os.Stat("../../.env"); err == nil {
		_ = godotenv.Load("../../.env")
	}

	dbPool = initDatabase()
	defer dbPool.Close()
	minioClient = initMinio()

	e := echo.New()

	// FIXED: Middleware signature for Echo v5 (*echo.Context)
	adminOnly := func(next echo.HandlerFunc) echo.HandlerFunc {
		return func(c *echo.Context) error {
			if c.Request().Header.Get("X-Admin-Token") != os.Getenv("ADMIN_TOKEN") {
				return c.JSON(http.StatusUnauthorized, map[string]string{"error": "Unauthorized"})
			}
			return next(c)
		}
	}

	api := e.Group("/api/v1")
	site := api.Group("/site")

	// FIXED: Handler signature for Echo v5 (*echo.Context)
	site.GET("/config", func(c *echo.Context) error {
		ctx := context.Background()
		cfg := SiteConfig{Settings: make(map[string]string), Assets: make(map[string]SiteAsset)}
		sRows, _ := dbPool.Query(ctx, "SELECT key, value FROM config.site_settings")
		for sRows.Next() {
			var k, v string
			sRows.Scan(&k, &v)
			cfg.Settings[k] = v
		}
		aRows, _ := dbPool.Query(ctx, "SELECT key, src, alt, updated_at FROM config.site_assets")
		for aRows.Next() {
			var k string; var a SiteAsset
			aRows.Scan(&k, &a.Src, &a.Alt, &a.UpdatedAt)
			cfg.Assets[k] = a
		}
		skRows, _ := dbPool.Query(ctx, "SELECT category, items FROM config.skills ORDER BY sort_order ASC")
		for skRows.Next() {
			var s SkillCategory
			skRows.Scan(&s.Category, &s.Items)
			cfg.Skills = append(cfg.Skills, s)
		}
		return c.JSON(http.StatusOK, cfg)
	})

	site.PATCH("/settings/:key", func(c *echo.Context) error {
		key := c.Param("key")
		var body struct{ Value string `json:"value"` }
		if err := c.Bind(&body); err != nil { return err }
		_, err := dbPool.Exec(context.Background(), "UPDATE config.site_settings SET value=$1, updated_at=NOW() WHERE key=$2", body.Value, key)
		if err != nil { return c.JSON(500, err.Error()) }
		return c.JSON(http.StatusOK, map[string]string{"status": "Setting Updated"})
	}, adminOnly)

	projects := api.Group("/projects")
	projects.GET("", func(c *echo.Context) error {
		query := `SELECT p.id::TEXT, p.slug, p.title, p.category, p.year_range, p.summary, p.tech_stack, p.is_published, p.sort_order, p.created_at, p.updated_at, COALESCE(a.path, '') as p_path, COALESCE(a.alt_text, '') as p_alt FROM content.projects p LEFT JOIN media.assets a ON p.id = a.project_id AND a.is_preview = true WHERE p.is_published = true ORDER BY p.sort_order ASC`
		rows, err := dbPool.Query(context.Background(), query)
		if err != nil { return err }
		defer rows.Close()
		var results []Project
		for rows.Next() {
			var p Project; var pPath, pAlt string
			err := rows.Scan(&p.ID, &p.Slug, &p.Title, &p.Category, &p.YearRange, &p.Summary, &p.TechStack, &p.IsPublished, &p.SortOrder, &p.CreatedAt, &p.UpdatedAt, &pPath, &pAlt)
			if err == nil {
				p.Preview = &ProjectPreview{Path: pPath, Alt: pAlt}
				results = append(results, p)
			}
		}
		if results == nil { results = []Project{} }
		return c.JSON(http.StatusOK, results)
	})

	projects.GET("/:slug", func(c *echo.Context) error {
		slug := c.Param("slug")
		var p Project
		err := dbPool.QueryRow(context.Background(), `SELECT id::TEXT, slug, title, category, year_range, summary, COALESCE(description,''), COALESCE(long_description,''), tech_stack, is_published, sort_order, created_at, updated_at FROM content.projects WHERE slug = $1`, slug).Scan(&p.ID, &p.Slug, &p.Title, &p.Category, &p.YearRange, &p.Summary, &p.Description, &p.LongDescription, &p.TechStack, &p.IsPublished, &p.SortOrder, &p.CreatedAt, &p.UpdatedAt)
		if err != nil { return c.JSON(http.StatusNotFound, map[string]string{"error": "Project not found"}) }
		aRows, _ := dbPool.Query(context.Background(), "SELECT id, COALESCE(type,''), path, alt_text, COALESCE(caption,''), milestone_order, is_preview FROM media.assets WHERE project_id = $1::integer ORDER BY milestone_order ASC", p.ID)
		defer aRows.Close()
		for aRows.Next() {
			var a ProjectAsset
			aRows.Scan(&a.ID, &a.Type, &a.Path, &a.Alt, &a.Caption, &a.Order, &a.IsPreview)
			p.Assets = append(p.Assets, a)
			if a.IsPreview { p.Preview = &ProjectPreview{Path: a.Path, Alt: a.Alt} }
		}
		return c.JSON(http.StatusOK, p)
	})

	// 3. MEDIA PROXY (Fixed pointer signature)
	e.GET("/media/*", func(c *echo.Context) error {
		objectName := c.Param("*")
		bucketName := os.Getenv("MINIO_BUCKET_NAME")

		object, err := minioClient.GetObject(context.Background(), bucketName, objectName, minio.GetObjectOptions{})
		if err != nil {
			return c.JSON(http.StatusNotFound, map[string]string{"error": "Media not found"})
		}
		defer object.Close()

		info, err := object.Stat()
		if err != nil {
			return c.JSON(http.StatusNotFound, map[string]string{"error": "Object error"})
		}

		return c.Stream(http.StatusOK, info.ContentType, object)
	})

	log.Printf("🚀 Enterprise Engine v1.26.0 (Echo v5) Online on Port %s", os.Getenv("APP_PORT"))
	log.Fatal(e.Start(":" + os.Getenv("APP_PORT")))
}

func initDatabase() *pgxpool.Pool {
	dsn := fmt.Sprintf("postgresql://%s:%s@%s:%s/%s?sslmode=%s",
		os.Getenv("DB_USER"), os.Getenv("DB_PASSWORD"),
		os.Getenv("DB_HOST"), os.Getenv("DB_PORT"),
		os.Getenv("DB_NAME"), os.Getenv("DB_SSL_MODE"))
	pool, err := pgxpool.New(context.Background(), dsn)
	if err != nil { log.Fatalf("🚨 DB Error: %v", err) }

	sqlPath := "/migrations/init.sql"
	if _, err := os.Stat(sqlPath); os.IsNotExist(err) {
		sqlPath = "../../infra/migrations/init.sql"
	}
	sql, _ := os.ReadFile(sqlPath)
	pool.Exec(context.Background(), string(sql))
	log.Println("✅ DB Schemas Sync Active")
	return pool
}

func initMinio() *minio.Client {
	useSSL := os.Getenv("MINIO_USE_SSL") == "true"
	client, err := minio.New(os.Getenv("MINIO_ENDPOINT"), &minio.Options{
		Creds:  credentials.NewStaticV4(os.Getenv("MINIO_ROOT_USER"), os.Getenv("MINIO_ROOT_PASSWORD"), ""),
		Secure: useSSL,
	})
	if err != nil { log.Fatalf("🚨 MinIO Error: %v", err) }
	return client
}
