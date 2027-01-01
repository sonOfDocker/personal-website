FROM node:22-alpine AS build
WORKDIR /site
ENV ASTRO_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Pass --build-arg SHOW_DRAFTS=true to preview draft articles.
ARG SHOW_DRAFTS=false
RUN SHOW_DRAFTS=$SHOW_DRAFTS npm run build

FROM nginx:alpine
COPY --from=build /site/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
