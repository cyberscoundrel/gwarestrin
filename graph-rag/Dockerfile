# the pages people use (graph-rag/pages, served by src/pages.js)
FROM node:22-alpine AS pages
WORKDIR /pages
COPY pages/package.json ./
RUN npm install --no-audit --no-fund
COPY pages ./
RUN npm run build

FROM node:22-alpine

WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY src ./src
COPY --from=pages /pages/dist ./pages/dist
# the document store (a named volume takes this directory's owner)
RUN mkdir -p /app/documents && chown node:node /app/documents

USER node
# 8000: agents, the instance and the provisioner; 8001: people's pages, for the sign-in proxy only
EXPOSE 8000 8001
CMD ["node", "src/server.js"]
