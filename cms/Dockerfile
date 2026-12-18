# Development image for the Strapi CMS.
# Source is bind-mounted by docker-compose; node_modules lives in a named volume.
FROM node:22-bookworm-slim

# sharp / pg need no extra system libs on bookworm-slim, but git is handy for npx tools
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /opt/app
ENV NODE_ENV=development

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

EXPOSE 1337
CMD ["npm", "run", "develop"]
