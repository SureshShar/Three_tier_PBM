# PageBy.Me — Three-Tier Auto-Deploy Stack

A production-ready three-tier web application that auto-deploys to a VPS on every push to `main`.

**Frontend:** Nuxt 4 (Vue 3, SSR, Tailwind CSS)
**Backend:** Hono on Bun (REST API, Drizzle ORM)
**Database:** MySQL
**Deploy:** GitHub Actions → SSH → Docker Compose

---

## Architecture

```
Push to main → GitHub Actions → SSH into VPS → docker compose up → Live
```

```mermaid
flowchart LR
    dev([git push]) --> gh[(GitHub)]
    gh --> actions[GitHub Actions]
    actions -- SSH --> vps[VPS]
    subgraph vps_stack [Docker Compose on VPS]
        nginx[Nginx :80/:443] --> fe[Nuxt frontend :3000]
        nginx --> be[Hono backend :3081]
        be --> db[(MySQL)]
    end
```

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Nuxt 4, Vue 3, Tailwind CSS |
| Backend | Hono, Bun, Drizzle ORM |
| Database | MySQL 8 |
| Reverse Proxy | Nginx |
| Containers | Docker Compose |
| CI/CD | GitHub Actions (SSH deploy) |
| Secret Scanning | Gitleaks |

## Repository Layout

```
frontend/          → Nuxt 4 app (git submodule: pbm_frontend)
backend/           → Hono/Bun API (git submodule: pbm_backend)
nginx/             → Nginx reverse proxy config
docker-compose.yml → All services (db, backend, frontend, nginx)
.env.example       → Environment variable template
.github/workflows/
  deploy.yml       → Auto-deploy on push to main
  secret-scan.yml  → Gitleaks on every push/PR
```

## Quick Start

### Local Development

```bash
# Clone with submodules
git clone --recurse-submodules https://github.com/SureshShar/three-tier-devsecops-project.git
cd three-tier-devsecops-project

# Set up environment
cp .env.example .env
# Edit .env with your values

# Start everything
docker compose up -d
```

App is live at `http://localhost`.

### Deploy to VPS

1. **On your VPS**, install Docker and clone the repo:
   ```bash
   git clone --recurse-submodules https://github.com/SureshShar/three-tier-devsecops-project.git ~/three-tier-devsecops-project
   cp .env.example .env
   # Edit .env with production values
   docker compose up -d
   ```

2. **In GitHub**, add these repository secrets (Settings → Secrets → Actions):

   | Secret | Value |
   |---|---|
   | `VPS_HOST` | Your VPS IP or domain |
   | `VPS_USER` | SSH username |
   | `VPS_SSH_KEY` | Private SSH key |

3. **Push to `main`** — GitHub Actions SSHs into your VPS, pulls, and rebuilds. Done.

## Environment Variables

See [.env.example](.env.example) for the full list. Key variables:

| Variable | Description |
|---|---|
| `MYSQL_ROOT_PASSWORD` | MySQL root password |
| `MYSQL_DATABASE` | Database name |
| `ALLOWED_ORIGINS` | CORS origins for the backend |
| `NUXT_PUBLIC_API_BASE` | API URL the frontend calls |

## Security

- **Gitleaks** scans every push and PR for leaked secrets
- **`.gitignore`** blocks `.env`, `*.pem`, `*.key`
- Secrets are managed through environment variables, never committed

## License

[MIT](LICENSE)
