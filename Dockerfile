FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY . .
RUN npm run install-all && npm run build && npm prune --omit=dev

FROM node:22-bookworm-slim
WORKDIR /app
ENV PORT=8080
COPY --from=build --chown=node:node /app/package.json ./package.json
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/server ./server
COPY --from=build --chown=node:node /app/client/build ./client/build
USER node
EXPOSE 8080
CMD ["node", "server/index.js"]
