# Deploy (Vercel + VPS nginx)

## GitHub

1. Add repository secret **`CERSGIS_SSH_KEY`**: full PEM for `ubuntu@35.167.193.20` (read-only CMS export).
2. Run **Actions → Sync legacy CMS from VPS** manually after the first code push, or wait for the daily schedule (06:00 UTC).
3. Each sync commit on `main` triggers a Vercel deploy when the project is linked.

## Vercel

1. Import `kwame121/cersgis-landing`.
2. Framework: Next.js; install `pnpm install`; build `pnpm build`.
3. Add domains `cersgis.org` and `www.cersgis.org` when ready.

## VPS nginx (proxy to Vercel)

Keep Django static assets on disk; proxy everything else to the Vercel production URL.

```nginx
location ^~ /media/ {
    alias /home/ubuntu/live/cersgis/media/;
}

location ^~ /static/ {
    alias /home/ubuntu/live/cersgis/static/;
}

location / {
    proxy_pass https://YOUR_PROJECT.vercel.app;
    proxy_ssl_server_name on;
    proxy_set_header Host YOUR_PROJECT.vercel.app;
    proxy_set_header X-Forwarded-Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_http_version 1.1;
}
```

Test with `sudo nginx -t` before `sudo systemctl reload nginx`.

## Local refresh

```bash
pnpm pull:legacy
pnpm sync:legacy
```