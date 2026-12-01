FROM oven/bun:1-alpine
WORKDIR /app
COPY backend/package.json backend/bun.lock ./
RUN bun install --frozen-lockfile --production
COPY backend/ .
EXPOSE 3081
CMD ["bun", "run", "src/index.js"]
