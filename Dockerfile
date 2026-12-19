# ---------- 1-bosqich: yig‘ish (build) ----------
FROM node:20-alpine AS build
WORKDIR /app

# Avval faqat package fayllari — qatlam keshi ishlashi uchun
COPY package*.json ./
RUN npm ci || npm install

COPY . .
RUN npm run build

# ---------- 2-bosqich: ishga tushirish (nginx) ----------
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
