
# Stage 1: Build the React application
FROM node:20-alpine AS build

# Set the working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the remaining frontend files
COPY . .

# Build the production version
RUN npm run build

# Stage 2: Serve the application using Nginx
FROM nginx:alpine

# Copy the production build into Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Make port 80 available
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
