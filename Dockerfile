FROM node:22-bookworm-slim
WORKDIR /app
ENV PORT=8080 
COPY . .
RUN npm run install-all && npm run build
RUN npm prune --omit=dev
RUN chown -R 10001:10001 /app
USER 10001:10001
EXPOSE 8080
CMD ["npm","start"]
