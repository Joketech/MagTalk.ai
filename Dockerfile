# MagTalk.ai studio server. Serves the app and its cover artwork; no build step and no runtime packages needed.
FROM node:22-slim
WORKDIR /app
COPY package.json server.mjs ./
COPY public ./public
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4270
EXPOSE 4270
USER node
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD node -e "fetch('http://127.0.0.1:4270/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node","server.mjs"]
