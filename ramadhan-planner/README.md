**Nama:** Ridho Wicaksono
**NIM:** [241011700593]

# 🌙 Ramadhan Planner

Aplikasi To-Do List untuk membantu mengatur kegiatan selama bulan Ramadhan menggunakan **Express.js**, **JWT Authentication**, dan **MySQL** dengan Prisma ORM.

---

## 📋 Features

- ✅ **Authentication**
  - Register & Login dengan JWT
  - Password hashing menggunakan bcrypt
- ✅ **Todo Management**
  - Create, Read, Update, Delete Todo
  - Filter todo berdasarkan status
  - Toggle status todo (pending ↔ completed)
- ✅ **Category Management**
  - Create, Read, Update, Delete Category
  - Assign todo ke kategori tertentu

---

## 🛠️ Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: MySQL
- **ORM**: Prisma
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Testing**: Postman

---

## 📦 Installation

### Prerequisites

- Node.js (v20.x LTS)
- MySQL / XAMPP
- Git

### Setup Steps

1. **Clone Repository**
   ```bash
   git clone <repository-url>
   cd ramadhan-planner
   ```
2. **Install Dependencies**
   ```bash
    npm install
   ```
3. **Setup Environment Variables**
   ```.env
   DATABASE_URL="mysql://root:@localhost:3306/ramadhan_planner"
   JWT_SECRET=your_secret_key_here
   ```
4. **Setup Database**
   ```bash
   npx prisma migrate dev --name init
   ```
5. **Install Prisma Client**
   ```bash
   npm install @prisma/client
   ```
6. **Run Development Server**
   ```bash
   npm run dev
   ```

🧪 API Documentation :

Base URL : http://localhost:3000/api

_Authentication_
Register : POST /auth/register
Body: name, email, password

Login : POST /auth/login
Body: email, password
Response: { token, user }

_Categories_
Get All Categories (Public) : GET /categories

Get Category by ID (Public) : GET /categories/:id

Create Category (Protected) : POST /categories

Headers: Authorization: <token>
Body: name, color

Update Category (Protected) : PUT /categories/:id
Headers: Authorization: <token>
Body: name, color

Delete Category (Protected) : DELETE /categories/:id
Headers: Authorization: <token>

_Todos_
Get All Todos (Protected) : GET /todos
Headers: Authorization: <token>

Get Todo by ID (Protected) : GET /todos/:id
Headers: Authorization: <token>

Create Todo (Protected) : POST /todos
Headers: Authorization: <token>
Body: title, description, status, priority, dueDate, categoryId

Update Todo (Protected) : PUT /todos/:id
Headers: Authorization: <token>
Body: title, description, status, priority, dueDate, categoryId

Delete Todo (Protected) : DELETE /todos/:id
Headers: Authorization: <token>

Get Todos by Status (Protected) : GET /todos/status/:status
Headers: Authorization: <token>

Toggle Todo Status (Protected) : PATCH /todos/:id/toggle
Headers: Authorization: <token>

📁 Project Structure
ramadhan-planner/
├── controllers/
│ ├── AuthController.js
│ ├── CategoryController.js
│ └── TodoController.js
├── middlewares/
│ └── auth.js
├── prisma/
│ ├── client/
│ │ └── index.js
│ └── schema.prisma
├── routes/
│ ├── auth.js
│ ├── category.js
│ └── todo.js
├── utils/
│ └── validators/
│ ├── auth.js
│ └── todo.js
├── .env
├── .gitignore
├── index.js
├── package.json
└── README.md

## 👨‍🏫 Dosen Pengampu

**Nama**: Samso Supriyatna, S.Kom., M.Kom  
**Email**: samso.supriyatna@gmail.com

