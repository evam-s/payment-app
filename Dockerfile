# Stage 1: Build Angular app
FROM node:20 AS build

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source
COPY . .

# Accept build arguments
ARG BACKEND_HOST
ARG BACKEND_PORT
ARG TESTING_HOST
ARG TESTING_PORT

# Overwrite environment.prod.ts with values from build args
RUN echo ${BACKEND_HOST}
RUN echo ${BACKEND_PORT}
RUN echo ${TESTING_HOST}
RUN echo ${TESTING_PORT}
RUN echo "export const environment = { production: true, backendHost: '${BACKEND_HOST}', backendPort: '${BACKEND_PORT}', testingHost: '${TESTING_HOST}', testingPort: '${TESTING_PORT}' };" > src/environments.prod.ts
# Build Angular in production mode
RUN npm run build -- --configuration=production

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Copy built Angular files
# in angular 17+, files are inside browser, not outside.
COPY --from=build /app/dist/payment-app/browser/ /usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]
