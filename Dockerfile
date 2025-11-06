FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=deva

COPY . .

COPY relacao-meli-villatore-rodag.xlsx /app/relacao-meli-villatore-rodag.xlsx

EXPOSE 3000

CMD ["node", "index.js"]
