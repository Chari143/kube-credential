FROM node:18-slim
WORKDIR /app
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*
COPY package*.json ./
COPY tsconfig.json ./

RUN npm ci

COPY src/ ./src/
COPY prisma/ ./prisma/

RUN npx prisma generate

RUN npm run build

RUN npm prune --production

EXPOSE 3001

CMD ["npm", "start"]