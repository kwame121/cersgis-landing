#!/usr/bin/env bash
# Run on Kwame's Mac. The remote commands read published content only.
set -euo pipefail
umask 077

repo_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ssh_key="${CERSGIS_SSH_KEY_PATH:-${CERSGIS_SSH_KEY:-$HOME/.ssh/CERSGIS-BACKUP-2.pem}}"
if [[ "$ssh_key" == '~'* ]]; then
  ssh_key="${HOME}${ssh_key:1}"
fi
case $ssh_key in
  "~/"*) ssh_key="$HOME/${ssh_key:2}" ;;
esac
if [[ "$ssh_key" == ~/* ]]; then
  ssh_key="${ssh_key/#\~/$HOME}"
fi
remote_python="${CERSGIS_REMOTE_PYTHON:-}"
remote_host="ubuntu@35.167.193.20"
output_dir="$repo_dir/imports/legacy"

if [[ ! -f "$ssh_key" ]]; then
  echo "SSH key not found: $ssh_key" >&2
  exit 1
fi
for command in ssh rsync python3; do
  if ! command -v "$command" >/dev/null 2>&1; then
    echo "Missing command: $command" >&2
    exit 1
  fi
done

if [[ -z "$remote_python" ]]; then
  # The system Python on the old VPS lacks Django. Find the existing app runtime.
  # Ignore unrelated login-shell messages and accept only our marked result.
  discovery="$(ssh -i "$ssh_key" -o BatchMode=yes "$remote_host" 'bash -s' <<'REMOTE'
cd /home/ubuntu/live/cersgis || exit 1
probe() {
  candidate="$1"
  if DJANGO_SETTINGS_MODULE=cersgis.settings "$candidate" -c \
    'import django; getattr(django, "setup", lambda: None)(); from portal.models import Blog' \
    </dev/null >/dev/null 2>&1; then
    printf 'CERSGIS_PYTHON=%s\n' "$candidate"
    exit 0
  fi
}

probe python
while IFS= read -r candidate; do
  probe "$candidate"
done < <(find /home/ubuntu -maxdepth 6 \( -type f -o -type l \) \
  \( -path '*/bin/python' -o -path '*/bin/python2' -o -path '*/bin/python2.7' \) \
  -print 2>/dev/null)
REMOTE
)"
  remote_python="$(printf '%s\n' "$discovery" | sed -n 's/^CERSGIS_PYTHON=//p' | head -n 1)"
fi

if [[ -z "$remote_python" ]]; then
  echo "No usable Django interpreter found under /home/ubuntu." >&2
  echo "Share the CERSGIS uWSGI virtualenv path, then rerun with CERSGIS_REMOTE_PYTHON=/path/to/bin/python." >&2
  exit 1
fi
if [[ ! "$remote_python" =~ ^[a-zA-Z0-9_./-]+$ ]]; then
  echo "CERSGIS_REMOTE_PYTHON must be a simple executable path" >&2
  exit 1
fi
echo "Using remote Python: $remote_python"

mkdir -p "$output_dir/media"
raw_export="$output_dir/published.json.partial"
trap 'rm -f "$raw_export"' EXIT

ssh -i "$ssh_key" -o BatchMode=yes "$remote_host" \
  "cd /home/ubuntu/live/cersgis && DJANGO_SETTINGS_MODULE=cersgis.settings $remote_python -" \
  < "$repo_dir/scripts/export-legacy-content.py" > "$raw_export"

python3 "$repo_dir/scripts/prepare-legacy-media.py" \
  "$raw_export" "$output_dir/media-files.nul"
mv "$raw_export" "$output_dir/published.json"

if [[ -s "$output_dir/media-files.nul" ]]; then
  # macOS rsync lacks --ignore-missing-args. Exit 23 means a DB path is missing on disk.
  set +e
  rsync -az --from0 --files-from="$output_dir/media-files.nul" \
    -e "ssh -i $ssh_key -o BatchMode=yes" \
    "$remote_host:/home/ubuntu/live/cersgis/media/" "$output_dir/media/"
  rsync_status=$?
  set -e
  if [[ "$rsync_status" -ne 0 && "$rsync_status" -ne 23 ]]; then
    exit "$rsync_status"
  fi
  if [[ "$rsync_status" -eq 23 ]]; then
    echo "Warning: some referenced media files are missing on the server." >&2
  fi
fi

echo "Local export: $output_dir/published.json"
echo "Local media:  $output_dir/media/"
