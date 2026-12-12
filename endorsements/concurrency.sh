#!/usr/bin/env bash
# CI-only disposable database. Never take a remote connection string.
set -euo pipefail
export PGHOST=127.0.0.1 PGUSER=postgres PGPORT=5432 PGDATABASE=endorsement_ci
psql -X -v ON_ERROR_STOP=1 -c 'create role anon; create role authenticated; create role service_role;'
psql -X -v ON_ERROR_STOP=1 -f supabase/migrations/202612120001_endorsements.sql
query() {
 psql -XAt -v ON_ERROR_STOP=1 -c "select public.endorsement_api('$1', jsonb_build_object('ip',repeat('a',64),'key',repeat('b',64),'purpose','endorse','proof','stub','challenge','10000000-0000-4000-8000-000000000000','captcha','stub'))->>'status'"
}
test "$(query issue)" = send
tmp=$(mktemp -d)
for i in {1..12};do query verify > "$tmp/$i" & done
wait
test "$(grep -hx verified "$tmp"/* | wc -l)" = 1
test "$(grep -hx invalid "$tmp"/* | wc -l)" = 11
test "$(psql -XAt -c "select public.endorsement_api('count')->>'count'")" = 1
