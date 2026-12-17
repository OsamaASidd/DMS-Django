# Falcon-i DMS: source extract

The Falcon-i document management system is **Mayan EDMS s4.12**, a Python/Django app, with a custom branding app called `falcon_brand` added on top.
This code was extracted from the running Docker container (`mayanedms/mayanedms:s4.12`). It holds **no data and no secrets**.

## Layout
| Path | What |
|---|---|
| `mayan/` | Full Mayan EDMS Django project (backend + templates + app static files) |
| `mayan/settings/` | Django settings (`base.py`, `production.py`) |
| `mayan/urls/` | Root URL routing |
| `mayan/apps/<app>/` | Each feature is a Django app: `models.py`, `views/`, `api_views.py` (REST), `serializers.py`, `tasks.py` (Celery), `templates/`, `static/` |
| `mayan/apps/documents/` | Core: documents, files, versions, pages, upload |
| `mayan/apps/sources/` | Upload sources (web form, staging/watch folders, email) |
| `mayan/apps/dynamic_search/`, `search_*` | Search ("q PARTIAL tanveer" in the UI) |
| `mayan/apps/cabinets/`, `tags/`, `document_indexing/`, `checkouts/`, `metadata/`, `ocr/`, `document_states/` (workflows) | Sidebar features |
| `mayan/apps/appearance/` + `appearance_bootstrap/` | Frontend shell: base templates, menus, JS (`static/appearance/js`) |
| `falcon_brand/` | **Custom Falcon-i code**: `apps.py`, `appearance_themes.py`, template overrides (`templates/falcon_brand/app/*.html`), CSS/JS/images |
| `config/config.example.yml` | Runtime config from `/var/lib/mayan/config.yml`. **All passwords and keys are REDACTED** |
| `deploy/docker-compose.yml` | Stack: app (gunicorn + celery workers), PostgreSQL, RabbitMQ, Redis, Elasticsearch, Traefik |
| `requirements-installed.txt` | Python packages installed in the container venv |

## Runtime architecture
- **Web**: gunicorn `mayan.wsgi` on :8000 (port 80 on the host)
- **Workers**: Celery `-A mayan` (workers a–f on separate queues: ocr, indexing, search, ...) plus `celery beat`
- **DB**: PostgreSQL 15 · **Broker**: RabbitMQ · **Cache/locks**: Redis · **Search**: Elasticsearch
- **Frontend**: server-rendered Django templates, with Bootstrap + jQuery single-page navigation (`#/` URLs) in `appearance`

## Not included
- `node_modules/` (third-party JS vendor libraries): reinstall them, or take them from the upstream package
- All data: database, document storage, caches, `.env`, real `config.yml`

Upstream source: https://gitlab.com/mayan-edms/mayan-edms (GPLv2, see `mayan/LICENSE`)
