FROM php:8.2-fpm

# Install system dependencies and PHP extensions
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip \
    && docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd

WORKDIR /var/www/html

# Adjust permissions
COPY docker/php/uploads.ini /usr/local/etc/php/conf.d/uploads.ini
RUN chown -R www-data:www-data /var/www/html
