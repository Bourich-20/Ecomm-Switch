
# ==========================================
# BUILD STAGE
# ==========================================
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy frontend source
COPY . .

# Backend public URL
ARG VITE_API_BASE_URL=https://ecomm-switch-backend-982nct.hostkb.com/api

# Make variable available to Vite
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

# Build React application
RUN npm run build


# ==========================================
# NGINX PRODUCTION STAGE
# ==========================================
FROM nginx:1.27-alpine

# Remove default configuration
RUN rm -f /etc/nginx/conf.d/default.conf

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy production files
COPY --from=build /app/dist /usr/share/nginx/html

# Nginx port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
