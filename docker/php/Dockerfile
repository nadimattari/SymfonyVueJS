FROM dunglas/frankenphp:1-php8.4-bookworm AS base

ARG CADDYFILE=docker/caddy/Caddyfile
ARG PHP_INI=development
ARG PICO_VERSION=v0.1.0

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
RUN curl -fsSL https://picophp.dev/install | INSTALL_DIR=/usr/local/bin sh -s "${PICO_VERSION}"

WORKDIR /app

# Dev and UAT bind-mount the checkout at /app, so they only need the runtime.
FROM base AS dev

# Build frontend assets in a separate stage; the final PHP image has no Node runtime.
FROM node:22-bookworm AS frontend-assets

WORKDIR /app
COPY . .
RUN npm ci && npm run build

# Prod runs from a self-contained image with source, dependencies, and Vite output.
FROM base AS prod

ENV APP_ENV=prod \
    APP_DEBUG=0 \
    COMPOSER_ALLOW_SUPERUSER=1

COPY --from=frontend-assets /app/public/build ./public/build
COPY . .
RUN pico install \
        --frozen \
        --no-dev \
        --prefer-dist \
        --no-interaction \
        --no-progress \
        --optimize-autoloader \
        --no-scripts \
    && mkdir -p var/cache var/log \
    && chmod +x bin/console
