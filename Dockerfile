# Stage 1: Build React App
FROM node:20 as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine
COPY --from=build /app/dist /var/www/html
COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf

# We also need to copy the API files to the web root so Nginx can see them 
# (although Nginx proxies to PHP, fastcgi params need the file to exist in PHP container, 
# but sharing volume is usually easier in dev. For prod build, we copy them).
# HOWEVER, Nginx only serves static. The PHP container needs the files. 
# This container is "web", acting as the entry point. 
# For a "push to docker" flow, we usually make this image the one that does everything or orchestrate.
# Let's assume standard orchestration.
# This Dockerfile builds the Frontend Image.

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
