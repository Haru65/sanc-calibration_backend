# Background PDF export architecture

## Verified bottleneck and replacement

The legacy `POST /reports/render-archive` path remains available for rollback. It accepts every HTML document in the request, renders sequentially inside the API process, and writes the ZIP to that same response (`src/controllers/reportController.js`, `renderReportArchive`). A client/proxy disconnect therefore ends useful work, and each `page.pdf()` result is retained as a full in-memory buffer before being written. The old frontend also built those HTML documents in the browser before posting them (`frontend/src/pages/Invoices.jsx`, previous archive flow).

The replacement submits only invoice/report identifiers. `ExportJob` is PostgreSQL-backed, the independent worker claims rows with `FOR UPDATE SKIP LOCKED`, and rendering/download lifetimes are independent. Each PDF is cached by report content, revision timestamp, certificate settings, template version, asset origin, variant, and PDF options. The final ZIP is streamed from cached files to a private `.part` file and atomically renamed only after finalization and a fencing check.

The worker and frontend renderer share the production certificate components. Run `npm run build:report-renderer` in the frontend whenever certificate components or `index.css` change; it produces `backend/src/generated/reportRenderer.cjs`. Bump `PDF_TEMPLATE_VERSION` for any appearance-affecting asset or renderer change.

## API

All routes require the existing session cookie or bearer token.

- `POST /reports/exports` — body: `{ "invoiceId": 1310409, "reportTypes": ["calibration", "test"], "reportIds": [1, 2] }`; returns HTTP 202 and `{ jobId, status, message }`. `selectedReportIds` is accepted as an alias. Identical active or unexpired completed requests return the existing job.
- `GET /reports/exports/:jobId/status` — returns real completed-render counts and percentage.
- `GET /reports/exports/:jobId/download` — authorizes ownership, rejects incomplete/expired jobs, then uses `X-Accel-Redirect` or a range-capable Node stream.
- `GET /reports/exports` — returns the requesting user's 50 most recent jobs.
- `POST /reports/exports/:jobId/retry` — requeues a failed or cancelled job.
- `POST /reports/exports/:jobId/cancel` — cancels a pending/processing job; fencing prevents a stale worker from publishing.

`filePath` and cache paths are never returned by the API. Invoice/report membership is checked at submission, job ownership is checked on every job route, and only server-derived storage names are accepted.

## Database migration

The migration is `prisma/migrations/20261209000000_add_export_jobs/migration.sql`.

```bash
cd /path/to/backend
npx prisma generate
npx prisma migrate deploy
```

The local index drift was reconciled by making `20261208000000_add_listing_indexes` idempotent; all seven intended indexes now exist and that migration is applied. The export tables, enums, indexes, columns, defaults, and foreign keys were also verified to match `20261209000000_add_export_jobs`, but they were previously created under the `postgres` owner. Before resolving that migration as applied locally, transfer the two table owners to the configured application role and grant enum usage as described in the recovery note below. An unrelated empty local directory named `20260930130000_promote_admins_to_superadmin` has no `migration.sql` and should be reconciled separately before relying on `prisma migrate status`.

Local ownership recovery (replace `sanc` if `DATABASE_URL` uses another role):

```bash
sudo -u postgres psql -d sanc_db -v ON_ERROR_STOP=1 <<'SQL'
ALTER TABLE public."ExportJob" OWNER TO sanc;
ALTER TABLE public."PdfCacheEntry" OWNER TO sanc;
GRANT USAGE ON TYPE public."ExportJobStatus" TO sanc;
GRANT USAGE ON TYPE public."PdfCacheStatus" TO sanc;
SQL

npx prisma migrate resolve --applied 20261209000000_add_export_jobs
npx prisma migrate deploy
```

## Private storage

Replace `sanc-app` with the Unix account used by both PM2 processes:

```bash
sudo install -d -o sanc-app -g sanc-app -m 0750 /var/lib/sanc
sudo install -d -o sanc-app -g www-data -m 0750 /var/lib/sanc/exports
sudo install -d -o sanc-app -g sanc-app -m 0750 /var/lib/sanc/pdf-cache
sudo install -d -o sanc-app -g sanc-app -m 0750 /var/lib/sanc/temp
sudo find /var/lib/sanc -type f -exec chmod 0640 {} \;
```

Do not mount these directories through Express static middleware. Cleanup expires only temporary export archives and abandoned `.part` files; it does not delete report rows or permanent certificate records.

## Fastpanel / Nginx

Add this inside the `sancapi.zeptac.com` server block. The trailing slashes are intentional:

```nginx
location /protected-exports/ {
    internal;
    alias /var/lib/sanc/exports/;
    sendfile on;
    aio threads;
    tcp_nopush on;
    gzip off;
    add_header Cache-Control "private, no-store" always;
}

location / {
    proxy_pass http://127.0.0.1:5000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Nginx handles range requests for the internal location. Leave existing TLS, HTTP/3, CORS, and security-header directives intact. Do not add a public alias. Validate and reload explicitly:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

## Environment

The complete documented set is in `.env.example`. Production-critical values include the three absolute storage paths, queue limits, storage/free-space limits, lease/heartbeat periods, render timeout, worker/PDF concurrency, TTL, `REPORT_ASSET_BASE_URL`, and `PDF_ALLOWED_RESOURCE_ORIGINS`. Start with one worker process and one PDF render. Set `CHROME_PATH` to a system Chrome/Chromium installation in production so Chromium uses the host's sandbox. If `CHROME_PATH` is unset, the application falls back to the bundled serverless Chromium binary, which requires `--no-sandbox` and `--no-zygote` together.

## Build and PM2 deployment

```bash
cd /path/to/frontend
npm ci
npm run build:report-renderer
npm run build

cd /path/to/backend
npm ci
npx prisma generate
npx prisma migrate deploy
pm2 startOrReload ecosystem.config.cjs --update-env
pm2 save
```

Deploy the backend migration/API/worker before the new frontend. The checked-in PM2 configuration runs `sanc` and `sanc-export-worker` independently. The worker handles `SIGTERM`/`SIGINT`, stops claiming work, closes Chromium, and releases the Prisma client. A killed worker's lease is reclaimed; attempts are bounded and stale final attempts become `FAILED`.

## Monitoring

Structured worker logs include job ID, worker ID, attempt, lease version, report counts, cache hits, archive bytes, failures, process memory, Chromium process-tree RSS, active/pending counts, and storage availability. Existing API process metrics remain available through `/health` when `PERFORMANCE_METRICS_ENABLED=true`. Never log report HTML, cookies, or certificate content.

## Test status and safe load plan

Verified locally:

- Prisma schema validation and client generation.
- Backend module/syntax imports.
- ZIP streaming, duplicate-name handling, and traversal sanitization via `npm test`.
- Server-render bundle generation and a test-certificate HTML render.
- Full Vite production build.

Not executed against the local database because of the pre-existing migration-history failure above: live queue claiming/recovery, authenticated download, worker restart, cancellation races, and cache reuse. No 10/50/100-document or 50/100 MB load test was run against production. After migration reconciliation, run those cases in staging while recording API/worker/Chromium RSS, CPU, render duration, cache hit rate, archive size, free space, and API latency. Perform browser screenshot/PDF comparison for representative calibration and test reports before enabling the frontend flow.

## ERPNext sync audit (no business-logic change)

The scheduled sync fetches up to 50 rows where `custom_integrated = 0` every five minutes. It sets `custom_integrated = 1` only after a non-pending upsert. An acknowledgment API failure leaves the row at zero, and deliberately pending/unmatched rows are also not acknowledged. Because the query is ordered newest-first, either condition can repeatedly return the same 50 invoices. The scheduler already logs `acknowledgmentFailed`; alert on a nonzero repeated value and inspect `acknowledgmentErrors`. No synchronization semantics were changed as part of exports.

## Rollback

1. Deploy the previous frontend so it uses `POST /reports/render-archive` again; that endpoint was intentionally retained.
2. `pm2 stop sanc-export-worker` and reload the API's previous release.
3. Leave the additive tables/enums in place during rollback. Removing them while jobs or files exist is destructive and is not required for application rollback.
4. After the TTL, remove temporary export files through the cleanup worker or an explicitly reviewed maintenance procedure.
5. If the new frontend is retained while the worker is stopped, submissions remain `PENDING`; therefore roll back the frontend and worker together.

## Remaining risks

- Production visual equivalence still requires screenshot/PDF review even though the worker bundle is built from the same React components and CSS.
- The frontend still invokes the established ERPNext calibration-report creation flow before queue submission. That preserves existing behavior, but this preparatory API work is not itself backgrounded.
- Browser assets come only from the configured trusted frontend origin. An outage there can omit image assets; signatures already stored as data URLs remain embedded. Consider embedding versioned print assets in a later, visually verified release.
- ZIP32 limits the implementation to 4 GB per entry/archive; configured export limits are intentionally much lower.
