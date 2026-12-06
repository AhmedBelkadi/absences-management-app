#!/bin/sh
set -e
php artisan migrate --force
php artisan db:seed --force
php artisan storage:link >/dev/null 2>&1 || true
exec php artisan serve --host=0.0.0.0 --port=8000
