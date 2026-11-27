FROM dunglas/frankenphp:1-php8.4-bookworm

ARG CADDYFILE=docker/caddy/Caddyfile
ARG PHP_INI=development

# FrankenPHP images include docker-php-extension-installer:
# https://frankenphp.dev/docs/docker/#how-to-install-more-php-extensions
RUN install-php-extensions \
    pdo_pgsql \
    intl \
    zip \
    opcache \
    && cp "$PHP_INI_DIR/php.ini-${PHP_INI}" "$PHP_INI_DIR/php.ini"

COPY ${CADDYFILE} /etc/frankenphp/Caddyfile
COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

WORKDIR /app
