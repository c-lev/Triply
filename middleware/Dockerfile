FROM node:22

WORKDIR /app

COPY package*.json ./

RUN npm install
RUN npm install --save-dev @types/express @types/node @types/axios typescript ts-node

COPY . .

EXPOSE 3000

CMD ["npx", "ts-node", "src/app.ts"]