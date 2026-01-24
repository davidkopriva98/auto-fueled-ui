FROM node:18-alpine AS build
# Set the working directory
WORKDIR /app
# Copy application
COPY . .
# Install dependencies
RUN npm install -g @angular/cli
RUN npm ci
RUN ng build -c development
# Serve the app using Nginx
FROM nginx:1.29.4-alpine
# Copy the rest of the application code
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist/auto-fueled-ui/browser/ /usr/share/nginx/html
