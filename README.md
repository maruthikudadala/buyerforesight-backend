# BuyerForeSight Backend Assignment

User Management REST API built using Node.js, Express, and SQLite.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- SQLite
- REST API
- GitHub
- Render Deployment

---

## 📂 Project Structure

```
buyerforesight-assignment
│
├── src
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── db
│   └── app.js
│
├── server.js
├── package.json
├── users.db
├── .gitignore
├── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone repo

```
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd buyerforesight-assignment
```

### 2. Install packages

```
npm install
```

### 3. Run server

```
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

## 📌 API Endpoints

### GET /users

List users

```
/users
/users?search=john
/users?sort=name&order=asc
```

---

### GET /users/:id

```
/users/1
```

---

### POST /users

```
POST /users
```

Body

```
{
  "name": "John",
  "email": "john@mail.com",
  "age": 25
}
```

---

### PUT /users/:id

```
PUT /users/1
```

---

### DELETE /users/:id

```
DELETE /users/1
```

---

## 💾 Data Storage

SQLite database used

```
users.db
```

Table:

```
users
id
name
email
age
```

---

## 🌐 Deployment

Deployed using Render

Example:

```
https://your-api.onrender.com/users
```

---

## 👨‍💻 Author

Assignment submitted for BuyerForeSight Backend Engineer Assessment
