## Use a Node.js base image
#FROM node:16-alpine
#
## Set the working directory
#WORKDIR /app
#
## Install Angular CLI globally
#RUN npm install -g @angular/cli
#
## Copy package.json and package-lock.json to install dependencies
#COPY package.json package-lock.json ./
#
## Install dependencies
#RUN npm install --legacy-peer-deps
#
## Copy the rest of the application code
#COPY . .
#
## Build the Angular application
#RUN ng build --watch &
#
## Expose the port that the app runs on
#EXPOSE 4200
#
## Start the Angular application
#CMD ["npm", "start"]


FROM node:22.11.0 as build

WORKDIR /app

#RUN npm config set strict-ssl false

RUN npm cache clean --force

COPY . .
RUN npm install --force
RUN npm run build --force

FROM nginx:latest

#COPY --from=build /app/dist /usr/share/nginx/html

COPY --from=build /app/dist /app

COPY /nginx/config/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

