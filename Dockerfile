FROM gitlab.autohaus-royal.de:5050/devops/base-images/node:pre-16-alpine-3.17

WORKDIR /app

COPY ./package.json ./
COPY ./.yarn ./.yarn
COPY ./.yarnrc.yml ./
COPY ./yarn.lock ./
COPY ./node_modules ./node_modules
COPY ./tsconfig.json ./
COPY ./dist ./dist

CMD [ "yarn", "start:prod" ]
