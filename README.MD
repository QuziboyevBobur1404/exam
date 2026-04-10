# Exam API — Hujjat

Base URL: `http://localhost:4001/api/v1`

---

## Ishga tushirish

```bash
cp .env.example .env   # .env faylini yarating
npm install
npm run dev
```

---

## Autentifikatsiya

### Ro'yxatdan o'tish

**POST** `/auth/register`

```json
{
  "name": "Ali Valiyev",
  "email": "ali@gmail.com",
  "password": "123456"
}
```

### Kirish

**POST** `/auth/login`

```json
{
  "email": "ali@gmail.com",
  "password": "123456"
}
```

> Javobdan `token` ni saqlang — himoyalangan endpointlar uchun kerak.

---

## Foydalanuvchilar 🔒 Admin

### Barcha foydalanuvchilarni olish

**GET** `/users`
`Authorization: Bearer <token>`

### Rol yangilash

**PATCH** `/users/:id/role`
`Authorization: Bearer <token>`

```json
{
  "role": "admin"
}
```

---

## Kategoriyalar

### Barcha kategoriyalarni olish (public)

**GET** `/categories`

### Kategoriya qo'shish 🔒 Admin

**POST** `/categories`
`Authorization: Bearer <token>`

```json
{
  "name": "Elektronika",
  "icon": "electronics"
}
```

---

## Mahsulotlar

### Barcha mahsulotlarni olish (public)

**GET** `/products`

### Mahsulot qo'shish 🔒 Admin

**POST** `/products`
`Authorization: Bearer <token>`

```json
{
  "name": "iPhone 15",
  "price": 1200,
  "image": "https://example.com/image.jpg",
  "category_id": 1,
  "old_price": 1400,
  "description": "Apple iPhone 15 — 128GB"
}
```

---

## Savat 🔒 Foydalanuvchi

### Savatni ko'rish

**GET** `/cart`
`Authorization: Bearer <token>`

### Savatga qo'shish

**POST** `/cart/items`
`Authorization: Bearer <token>`

```json
{
  "product_id": 1,
  "quantity": 2
}
```

### Miqdorni yangilash

**PATCH** `/cart/items/:id`
`Authorization: Bearer <token>`

```json
{
  "quantity": 3
}
```

### Savatdan o'chirish

**DELETE** `/cart/items/:id`
`Authorization: Bearer <token>`

### Savatni tozalash

**DELETE** `/cart`
`Authorization: Bearer <token>`

---

## Wishlist 🔒 Foydalanuvchi

### Wishlistni ko'rish

**GET** `/wishlist`
`Authorization: Bearer <token>`

### Qo'shish

**POST** `/wishlist/:productId`
`Authorization: Bearer <token>`

### O'chirish

**DELETE** `/wishlist/:productId`
`Authorization: Bearer <token>`

### Hammasini savatga o'tkazish

**POST** `/wishlist/move-all-to-cart`
`Authorization: Bearer <token>`

---

## Buyurtmalar 🔒 Foydalanuvchi

### Buyurtma berish

**POST** `/orders`
`Authorization: Bearer <token>`

### Mening buyurtmalarim

**GET** `/orders/my`
`Authorization: Bearer <token>`

### Bitta buyurtmani ko'rish

**GET** `/orders/my/:id`
`Authorization: Bearer <token>`

### Buyurtmani bekor qilish

**PATCH** `/orders/my/:id/cancel`
`Authorization: Bearer <token>`

### Status yangilash 🔒 Admin

**PATCH** `/orders/:id/status`
`Authorization: Bearer <token>`

```json
{
  "status": "delivered"
}
```

---

## To'lov 🔒 Foydalanuvchi

### To'lov statusini ko'rish

**GET** `/payments/:orderId/status`
`Authorization: Bearer <token>`

---

## Fayl yuklash 🔒 Foydalanuvchi

### Fayl yuklash

**POST** `/files/upload`
`Authorization: Bearer <token>`
`Content-Type: multipart/form-data`

| Field | Tur  | Tavsif          |
| ----- | ---- | --------------- |
| file  | File | Max hajmi: 5 MB |

---

## Belgilar

| Belgi  | Ma'no                  |
| ------ | ---------------------- |
| 🔒     | Token talab qilinadi   |
| 👑     | Faqat admin            |
| Public | Token talab qilinmaydi |
