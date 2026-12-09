# Deploy (Vercel + VPS nginx)

## GitHub

1. Add repository secret **`CERSGIS_SSH_KEY`**: full PEM for `ubuntu@35.167.193.20` (read-only CMS export).
2. Run **Actions → Sync legacy CMS from VPS** manually after the first code push, or wait for the daily schedule (06:00 UTC).
3. Each sync commit on `main` triggers a Vercel deploy when the project is linked.

## Vercel

1. Import `kwame121/cersgis-landing`.
2. Framework: Next.js; install `pnpm install`; build `pnpm build`.
3. Add domains `cersgis.org` and `www.cersgis.org` when ready. **Canonical host:** `https://www.cersgis.org` (see `lib/seo.ts`; apex should redirect to www on Vercel).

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
    proxy_pass http://127.0.0.1:8743;
    proxy_set_header Host cersgis-landing-two.vercel.app;
    proxy_set_header X-Forwarded-Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_http_version 1.1;
}
```

Test with `sudo nginx -t` before `sudo service nginx reload`.

On Ubuntu 14.04 / nginx 1.4.6, upstream HTTPS to Vercel needs a local TLS-capable forwarder. Use the **threaded** Python proxy (`scripts/vercel_cersgis_proxy.py`) on `127.0.0.1:8743`. A single-threaded proxy will hang the site under normal browser parallel asset loads.

Install on the VPS:

```bash
install -m 755 scripts/vercel_cersgis_proxy.py /home/ubuntu/bin/vercel_cersgis_proxy.py
sudo cp scripts/vercel-cersgis-proxy.upstart.conf /etc/init/vercel-cersgis-proxy.conf
sudo initctl reload-configuration
sudo initctl restart vercel-cersgis-proxy
```

Upstart job name: `vercel-cersgis-proxy`. nginx proxies to that port with `Host: cersgis-landing-two.vercel.app`.

Rollback: restore `/etc/nginx/sites-available/cersgis.org.bak.20261127-before-vercel` and reload nginx; `sudo initctl stop vercel-cersgis-proxy`.

## Local refresh

```bash
pnpm pull:legacy
pnpm sync:legacy
```