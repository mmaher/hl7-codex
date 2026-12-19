# Development image for the npm workspace: the TanStack Start frontend (web)
# and the @codex/ui design system (ui). Built from the repo root so both are visible.
# Source is bind-mounted by docker-compose; node_modules lives in named volumes.
# The same image runs the website (default) and Storybook (see docker-compose.yml).
FROM node:22-bookworm-slim

WORKDIR /repo
ENV NODE_ENV=development

COPY package.json package-lock.json ./
COPY web/package.json web/
COPY ui/package.json ui/
RUN npm ci --no-audit --no-fund

COPY web web
COPY ui ui

WORKDIR /repo/web
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
