# Development image for the TanStack Start frontend.
# Source is bind-mounted by docker-compose; node_modules lives in a named volume.
FROM node:22-bookworm-slim

WORKDIR /app
ENV NODE_ENV=development

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
