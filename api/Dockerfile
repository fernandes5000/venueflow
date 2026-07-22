FROM node:22-alpine AS build
WORKDIR /workspace
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY api/package.json ./api/package.json
RUN pnpm install --filter @venueflow/api... --frozen-lockfile
COPY api ./api
RUN pnpm --dir api build

FROM node:22-alpine AS runtime
WORKDIR /app
RUN corepack enable
ENV NODE_ENV=production
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY api/package.json ./api/package.json
RUN pnpm install --filter @venueflow/api --prod --frozen-lockfile
COPY --from=build /workspace/api/dist ./api/dist
EXPOSE 3000
CMD ["node", "api/dist/main.js"]
