FROM node:22-alpine

WORKDIR /app




# RUN apk add --no-cache ca-certificates && update-ca-certificates

# COPY root-ca.crt /usr/local/share/ca-certificates/root-ca.crt

# RUN update-ca-certificates





COPY package*.json ./

RUN npm install



COPY . .

EXPOSE 3000

CMD ["npx", "ts-node", "-O", "{\"types\":[\"node\"]}", "src/app.ts"]