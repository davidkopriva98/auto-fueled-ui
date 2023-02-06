FROM node:18-alpine
# Set the working directory
WORKDIR /app
# Copy package.json and package-lock.json
COPY package*.json ./
# Install dependencies
RUN npm install -g @angular/cli
RUN npm ci
# Copy the rest of the application code
COPY . .
# Build the application
CMD ng serve --host 0.0.0.0 --live-reload false --public-host miki-zajcek-autofueled.duckdns.org
