# homework-65

<div align="center">

<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
<img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose" />
<img src="https://img.shields.io/badge/Passport.js-34E27A?style=for-the-badge&logo=passport&logoColor=white" alt="Passport.js" />

<br />
<br />

<img src="https://img.shields.io/badge/version-1.0.0-blue?style=flat-square" alt="Version" />
<img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License" />
<img src="https://img.shields.io/badge/author-mihuilsu-orange?style=flat-square" alt="Author" />
<img src="https://img.shields.io/badge/status-active-brightgreen?style=flat-square" alt="Status" />

<br />
<br />

> **Express.js server with Passport authentication integrated with MongoDB Atlas — read data from the cloud and render it on the server.**

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [MongoDB Atlas Setup](#mongodb-atlas-setup)
  - [Environment Variables](#environment-variables)
- [Project Structure](#-project-structure)
- [API Routes](#-api-routes)
- [Usage](#-usage)
- [Author](#-author)

---

## 🌐 Overview

**homework-65** is a continuation of the Passport.js authentication project. This iteration integrates the Express server with **MongoDB Atlas** — a fully managed cloud database. The server can now query a MongoDB collection and render the results directly on a page, completing a full authentication + data layer.

---

## ✨ Features

- 🔐 **Passport.js Authentication** — local strategy with session support
- ☁️ **MongoDB Atlas Integration** — cloud-hosted database via Mongoose
- 📦 **Data Read Route** — fetches documents from a collection and passes them to the view
- 🗂️ **MVC-like Structure** — clean separation of routes, models, and views
- 🔄 **Session Persistence** — user sessions stored securely
- 🛡️ **Protected Routes** — middleware guards for authenticated-only pages

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) | Runtime environment |
| ![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white) | Web framework |
| ![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white) | Cloud database |
| ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat-square&logo=mongoose&logoColor=white) | ODM for MongoDB |
| ![Passport](https://img.shields.io/badge/Passport.js-34E27A?style=flat-square&logo=passport&logoColor=white) | Authentication middleware |
| ![EJS](https://img.shields.io/badge/EJS-B4CA65?style=flat-square&logo=ejs&logoColor=black) | Templating engine |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- ![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18.0.0-339933?style=flat-square&logo=nodedotjs&logoColor=white)
- ![npm](https://img.shields.io/badge/npm-%3E%3D9.0.0-CB3837?style=flat-square&logo=npm&logoColor=white)
- A **MongoDB Atlas** account — [Sign up free](https://www.mongodb.com/cloud/atlas)

---

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/mihuilsu/homework-65.git

# 2. Navigate into the project directory
cd homework-65

# 3. Install all dependencies
npm install

# 4. Copy the example environment file
cp .env.example .env

# 5. Fill in your environment variables (see section below)

# 6. Start the development server
npm run dev
```

The server will be running at **http://localhost:3000**

---

### MongoDB Atlas Setup

Follow these steps to connect your own MongoDB Atlas cluster:

1. **Create a free cluster** at [cloud.mongodb.com](https://cloud.mongodb.com)
2. In **Database Access**, create a new database user with read/write privileges
3. In **Network Access**, add your IP address (or `0.0.0.0/0` for development)
4. Click **Connect → Connect your application** and copy the connection string
5. Replace `<username>`, `<password>`, and `<dbname>` in your `.env` file

```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/<dbname>?retryWrites=true&w=majority
```

---

### Environment Variables

Create a `.env` file in the root directory:

```env
# Server
PORT=3000

# MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/homework65?retryWrites=true&w=majority

# Session secret (use a long random string in production)
SESSION_SECRET=your_super_secret_session_key
```

> ⚠️ **Never commit your `.env` file to version control.** It is already listed in `.gitignore`.

---

## 📁 Project Structure

```
homework-65/
├── models/
│   ├── User.js          # Mongoose User schema
│   └── Item.js          # Mongoose schema for collection data
├── routes/
│   ├── auth.js          # Login / logout / register routes
│   └── data.js          # Data read route (MongoDB query)
├── views/
│   ├── index.ejs        # Home page
│   ├── login.ejs        # Login form
│   └── data.ejs         # Page rendering MongoDB documents
├── middleware/
│   └── isAuthenticated.js  # Route guard for protected pages
├── app.js               # Express app entry point
├── .env.example         # Example environment config
├── .gitignore
├── package.json
└── README.md
```

---

## 🔌 API Routes

| Method | Route | Access | Description |
|---|---|---|---|
| `GET` | `/` | Public | Home page |
| `GET` | `/login` | Public | Login form |
| `POST` | `/login` | Public | Authenticate with Passport |
| `GET` | `/logout` | Auth | Destroy session and redirect |
| `GET` | `/data` | Auth | **Fetch & display MongoDB collection** |

### `GET /data` — Data Read Route

This is the core new route introduced in this homework. It:

1. Verifies the user is authenticated (via `isAuthenticated` middleware)
2. Queries the `Item` collection in MongoDB Atlas using Mongoose
3. Passes the result array to the `data.ejs` template for rendering

```js
// routes/data.js
import express from 'express';
import { isAuthenticated } from '../middleware/isAuthenticated.js';
import Item from '../models/Item.js';

const router = express.Router();

// GET /data — protected route that reads from MongoDB Atlas
router.get('/data', isAuthenticated, async (req, res) => {
  try {
    // Fetch all documents from the Items collection
    const items = await Item.find({});
    res.render('data', { items });
  } catch (error) {
    console.error('Error fetching data from MongoDB:', error);
    res.status(500).send('Internal Server Error');
  }
});

export default router;
```

---

## 💻 Usage

1. Register or log in at `http://localhost:3000/login`
2. After successful authentication, navigate to `http://localhost:3000/data`
3. The page will display all documents fetched from your MongoDB Atlas collection

---

## 👤 Author

<div align="center">

<img src="https://img.shields.io/badge/GitHub-mihuilsu-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />

**mihuilsu**

</div>

---

<div align="center">

<img src="https://img.shields.io/badge/Made%20with-❤️-red?style=flat-square" alt="Made with love" />
<img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB Atlas" />

</div>
