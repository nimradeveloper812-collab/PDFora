FROM node:24-bookworm-slim
WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    libreoffice-writer libreoffice-calc libreoffice-impress fonts-liberation2 fonts-noto-core fonts-noto-cjk fonts-noto-extra fonts-noto-color-emoji fonts-crosextra-carlito fonts-crosextra-caladea \
    && apt-get clean

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

CMD ["node", "server.js"]
