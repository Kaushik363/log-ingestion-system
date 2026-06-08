FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN mkdir -p src/data && echo "[]" > src/data/logs.json

EXPOSE 3000

CMD ["node","index.js"]