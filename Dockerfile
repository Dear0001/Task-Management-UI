FROM node:latest

WORKDIR /app

COPY . .

RUN npm

RUN npm build

EXPOSE 3000

CMD ["npm", "start"]