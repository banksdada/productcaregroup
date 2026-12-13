FROM nginx:alpine

# Static site — no build step. Serve the files as-is.
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html styles.css app.js 404.html /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets

# Default nginx listens on port 80
EXPOSE 80
