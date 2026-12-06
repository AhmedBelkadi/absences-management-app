FROM php:8.2-cli

RUN apt-get update && apt-get install -y --no-install-recommends \
        git unzip libzip-dev libpng-dev libjpeg-dev libfreetype6-dev libonig-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo_mysql gd zip bcmath exif \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /app
COPY partie-web/ /app/

RUN composer install --no-dev --optimize-autoloader --no-interaction \
    && mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views storage/logs bootstrap/cache \
    && cp .env.example .env \
    && sed -i \
        -e 's#^APP_URL=.*#APP_URL=http://localhost:8000#' \
        -e 's/^DB_HOST=.*/DB_HOST=mysql/' \
        -e 's/^DB_DATABASE=.*/DB_DATABASE=absences_management/' \
        -e 's/^DB_USERNAME=.*/DB_USERNAME=absences/' \
        -e 's/^DB_PASSWORD=.*/DB_PASSWORD=secret/' \
        .env \
    && php artisan key:generate --force

COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 8000
ENTRYPOINT ["docker-entrypoint.sh"]
