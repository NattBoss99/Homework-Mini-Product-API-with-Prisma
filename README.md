# 🛒 Homework - Mini Product API with Prisma

Mini Product API built with Node.js, Express.js, Prisma ORM, and MySQL.

---

# 📌 Homework Requirements

## Task 1: Product Schema

สร้าง schema ของตาราง Product พร้อมทั้งจำลองข้อมูลสินค้า

| Field       | Type      | หมายเหตุ |
|-------------|-----------|-----------|
| id          | Int       | Primary Key, autoincrement |
| name        | String    | ชื่อสินค้า |
| description | String?   | รายละเอียดสินค้า (optional) |
| price       | Float     | ราคาสินค้า |
| stock       | Int       | จำนวนคงเหลือ |
| createdAt   | DateTime  | เวลาที่เพิ่มสินค้า (default now()) |

---

## Product Schema

```prisma
model Product {
  id          Int       @id @default(autoincrement())
  name        String
  description String?
  price       Float
  stock       Int
  createdAt   DateTime  @default(now())

  category    Category  @relation(fields: [categoryId], references: [id])
  categoryId  Int
}
```

---

# 📌 Task 2: Product API

## GET /products

ดึงรายการสินค้าทั้งหมด

ใช้:

```js
prisma.product.findMany()
```

---

## POST /products

เพิ่มสินค้าใหม่จากข้อมูลใน req.body

ใช้:

```js
prisma.product.create({
  data
})
```

Example Request Body:

```json
{
  "name": "Gaming Mouse",
  "description": "RGB Mouse",
  "price": 890.5,
  "stock": 10,
  "categoryId": 1
}
```

---

## GET /products/search?q=ชื่อสินค้า

ค้นหาสินค้าตามชื่อ

Example:

```bash
/products/search?q=mouse
```

ใช้:

```js
where: {
  name: {
    contains: q
  }
}
```

---

# 📌 Task 3: Category System

เพิ่ม model Category และให้สินค้าแต่ละชิ้นสังกัดหมวดหมู่เดียว

## Category Schema

```prisma
model Category {
  id       Int       @id @default(autoincrement())
  name     String

  products Product[]
}
```

---

## Product Relation

```prisma
model Product {
  ...

  category   Category @relation(fields: [categoryId], references: [id])
  categoryId Int
}
```

---

# 📌 Category API

## GET /categories

ดูหมวดหมู่ทั้งหมด

---

## POST /categories

เพิ่มหมวดหมู่

Example Request Body:

```json
{
  "name": "Gaming"
}
```

---

## GET /products/by-category/:id

ดูสินค้าทั้งหมดในหมวดหมู่นั้น

Example:

```bash
/products/by-category/1
```

---

# 🛠 Tech Stack

- Node.js
- Express.js
- Prisma ORM
- MySQL

---

# 📂 Project Structure

```bash
├── controllers/
├── routes/
├── services/
├── prisma/
├── server.js
├── package.json
└── README.md
```

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/NattBoss99/Homework-Mini-Product-API-with-Prisma.git
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Setup Database

Create `.env`

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/shop2_db"
```

---

## 4. Push Prisma Schema

```bash
npx prisma generate
npx prisma db push
```

---

## 5. Run Server

```bash
npm run dev
```

Server running at:

```bash
http://localhost:3000
```

---

# 👨‍💻 Author

Developed by NattBoss99
