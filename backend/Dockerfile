FROM node:19.6-bullseye-slim AS base
WORKDIR /usr/src/app
#Copy package json afin d'installer les dépéndances
COPY package*.json ./

#------------------------------------------------# Separate dev stage with nodemon and different CMD
FROM base as dev
RUN --mount=type=cache,target=/usr/src/app/.npm \
  npm set cache /usr/src/app/.npm && \
  npm install
COPY . .
# "npm run dev" corresponds to "nodemon src/index.js"
CMD ["npm", "start"]
