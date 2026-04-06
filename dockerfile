# FROM node:24 AS builder
# WORKDIR /app
# COPY package*.json ./
# RUN npm ci
# COPY . .
# RUN npm run build

FROM node:25-trixie-slim
ENV NODE_ENV=production


WORKDIR /app
COPY package*.json ./


RUN npm ci --only=production
COPY . .
EXPOSE 9001
USER node
CMD ["npm", "start"]


