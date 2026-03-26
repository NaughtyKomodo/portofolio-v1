# --- STAGE 1: Builder (Go 1.26) ---
FROM golang:1.26-alpine AS builder
WORKDIR /app

# Context Docker diasumsikan di root folder 'portfolio'
COPY apps/portfolio-be/go.mod apps/portfolio-be/go.sum ./
RUN go mod download

# Copy source code backend
COPY apps/portfolio-be/ .

# Copy migration dari folder infra (dalam build context root)
COPY infra/migrations/init.sql ./migrations/init.sql

# Build static binary
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o engine ./main.go

# --- STAGE 2: Runner (Alpine - High Reliability) ---
FROM alpine:latest
# Install CA-Certificates agar backend bisa komunikasi HTTPS (S3/Cloud Ready)
RUN apk --no-cache add ca-certificates
WORKDIR /

# Ambil binary dari stage builder
COPY --from=builder /app/engine /engine

# Ambil SQL migrasi agar kontainer mandiri
COPY --from=builder /app/migrations/init.sql /migrations/init.sql

EXPOSE 3002
ENTRYPOINT ["/engine"]
