FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npx next build
EXPOSE 3000
CMD ["npx", "next", "start"]
