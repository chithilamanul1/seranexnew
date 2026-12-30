FROM node:20-alpine AS builder

WORKDIR /app

# Copy package manifests and install dependencies
COPY frontend/package*.json ./frontend/
WORKDIR /app/frontend
RUN npm install

# Copy source and build static export
WORKDIR /app
COPY frontend ./frontend
WORKDIR /app/frontend
RUN npm run build

# Production static server
FROM node:20-alpine AS runner

WORKDIR /app
RUN npm install -g serve

COPY --from=builder /app/frontend/out ./out

ENV PORT=3000
EXPOSE 3000

CMD ["serve", "-s", "out", "-l", "3000"]
