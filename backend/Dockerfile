FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY prisma ./prisma
COPY prisma.config.ts ./
RUN npx prisma generate
# On Linux, Prisma 7's generator emits relative imports with a literal ".ts"
# extension (e.g. "./internal/class.ts"), which tsc leaves untouched, breaking
# `require()` at runtime. Windows-generated output doesn't have this issue.
# Rewrite them to ".js" so the compiled output resolves correctly.
RUN find generated -name '*.ts' -exec sed -i -e 's/\.ts"/\.js"/g' -e "s/\.ts'/\.js'/g" {} +
COPY tsconfig*.json nest-cli.json ./
COPY src ./src
RUN npm run build

FROM node:22-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
COPY --from=build /app/generated ./generated
COPY prisma ./prisma
COPY prisma.config.ts ./
EXPOSE 3000
CMD ["node", "dist/src/main.js"]
