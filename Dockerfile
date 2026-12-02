# Etapa 1: compila el sitio con Vite
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Se lee en tiempo de build (Vite la incrusta en el JS). Opcional.
ARG VITE_SPLINE_SCENE_URL=""
ENV VITE_SPLINE_SCENE_URL=$VITE_SPLINE_SCENE_URL

RUN npm run build

# Etapa 2: sirve dist/ con nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO /dev/null http://127.0.0.1/ || exit 1
