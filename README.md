# Doska — Trello’ga o‘xshash mini ilova

React + Vite asosida yozilgan oddiy kanban doskasi. Ma’lumotlar brauzerning `localStorage`’ida saqlanadi (server yoki ma’lumotlar bazasi kerak emas).

## Imkoniyatlar

- Ustunlar: qo‘shish, nomini o‘zgartirish (nomga bosing), o‘chirish
- Kartalar: qo‘shish, tahrirlash, rang belgisi, o‘chirish
- Kartalarni sichqoncha bilan surib, ustunlar orasida ko‘chirish va tartibini o‘zgartirish
- Telefon va klaviatura uchun muqobil: kartani “Tahrirlash” → “Ustun” ro‘yxatidan tanlash
- Sahifa yangilanganda ma’lumotlar yo‘qolmaydi

## Docker bilan ishga tushirish

```bash
# 1) Image yaratish
docker build -t doska-app .

# 2) Container sifatida ishga tushirish
docker run -d --name doska -p 8080:80 doska-app
```

Keyin brauzerda oching: <http://localhost:8080>

Foydali buyruqlar:

```bash
docker logs doska          # loglarni ko‘rish
docker stop doska          # to‘xtatish
docker start doska         # qayta yoqish
docker rm -f doska         # container’ni o‘chirish
```

Xohlasangiz, bitta buyruq bilan:

```bash
docker compose up -d --build
```

## Docker’siz (ishlab chiqish rejimi)

Node.js 18+ kerak.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ papkasiga production build
```

## Loyiha tuzilishi

```
.
├── Dockerfile          # 2 bosqichli: node (build) -> nginx (serve)
├── nginx.conf
├── docker-compose.yml
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx         # doska va “ustun qo‘shish”
    ├── Column.jsx      # ustun, drag-and-drop mantig‘i
    ├── Card.jsx        # karta va tahrirlash formasi
    ├── useBoard.js     # holat + localStorage
    └── styles.css
```
