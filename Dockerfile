FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && mkdir -p /store && chown -R node:node /store /app/.next
ENV NODE_ENV=production DATA_DIR=/store LOCAL_DEMO=false
USER node
EXPOSE 3000
CMD ["npm","start","--","--hostname","0.0.0.0"]
