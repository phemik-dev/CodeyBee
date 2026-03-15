FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --production

COPY server/ ./server/
COPY public/ ./public/

RUN mkdir -p uploads/knowledge repos

EXPOSE 3001

ENV NODE_ENV=production

CMD ["node", "server/index.js"]
