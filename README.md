# 🕯️ Lumo Candles — MERN Homepage

A premium, minimal Shopify-style homepage built with the **MERN stack**
(MongoDB, Express, React, Node.js) for an intern assessment task.

---

## 📁 Project Structure

```
lumo-candles/
├── client/                    # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx / .css
│       │   ├── Hero.jsx / .css
│       │   ├── Marquee.jsx / .css
│       │   ├── CandleFlame.jsx / .css   ← Reusable animated candle
│       │   ├── Products.jsx / .css
│       │   ├── About.jsx / .css
│       │   ├── Values.jsx / .css
│       │   ├── Newsletter.jsx / .css
│       │   └── Footer.jsx / .css
│       ├── App.jsx
│       ├── index.js
│       └── index.css
├── server/
│   ├── models/
│   │   ├── Product.js             # Mongoose product schema
│   │   └── Subscriber.js          # Newsletter subscriber schema
│   ├── routes/
│   │   ├── products.js            # GET /api/products
│   │   └── newsletter.js          # POST /api/newsletter/subscribe
│   └── index.js                   # Express app entry point
├── .env.example
├── .gitignore
└── package.json
```

---

## ⚡ Quick Start

### Prerequisites
- **Node.js** v18+ — https://nodejs.org
- **MongoDB** (local) OR a free **MongoDB Atlas** cluster

---

### Step 1 — Clone / unzip the project

```bash
cd lumo-candles
```

### Step 2 — Set up environment variables

```bash
cp .env.example .env
```

Open `.env` and set your MongoDB URI:

```env
PORT=5000
NODE_ENV=development

# Local MongoDB:
MONGO_URI=mongodb://localhost:27017/lumo-candles

# OR MongoDB Atlas (replace with your credentials):
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/lumo-candles

CLIENT_URL=http://localhost:3000
```

### Step 3 — Install all dependencies

```bash
npm run install-all
```

This installs both root (server) and client dependencies in one command.

### Step 4 — Run in development mode

```bash
npm run dev
```

This starts **both** servers concurrently:
- 🖥️  React client → http://localhost:3000
- 🔌  Express API  → http://localhost:5000

> **MongoDB not installed?** No problem — the app includes mock data fallback,
> so both the UI and API work without a database connection.

---

## 🔌 API Endpoints

| Method | Endpoint                    | Description                  |
|--------|-----------------------------|------------------------------|
| GET    | `/api/health`               | Health check                 |
| GET    | `/api/products`             | Get all products             |
| GET    | `/api/products/:id`         | Get single product           |
| POST   | `/api/newsletter/subscribe` | Subscribe with email         |

### Example — subscribe to newsletter:
```bash
curl -X POST http://localhost:5000/api/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email": "you@example.com"}'
```

---

## 🏗️ Available Scripts

| Script              | What it does                              |
|---------------------|-------------------------------------------|
| `npm run dev`       | Run client + server together (development)|
| `npm run server`    | Run Express server only (with nodemon)    |
| `npm run client`    | Run React client only                     |
| `npm start`         | Run Express server (production)           |
| `npm run install-all` | Install all dependencies               |

---

## 🎨 Design System

| Token          | Value       | Usage                    |
|----------------|-------------|--------------------------|
| `--cream`      | `#FAF7F2`   | Page background          |
| `--beige`      | `#F0E8D8`   | Section backgrounds      |
| `--sand`       | `#D9CBAF`   | Borders, muted elements  |
| `--brown`      | `#3D2B1F`   | Primary / hero color     |
| `--brown-mid`  | `#6B4A35`   | Secondary brown          |
| `--brown-light`| `#9C7A61`   | Accents, icons           |
| `--font-serif` | Cormorant Garamond | Headings         |
| `--font-sans`  | DM Sans     | Body, UI                 |

---

## 📦 Tech Stack

| Layer     | Technology          |
|-----------|---------------------|
| Frontend  | React 18, CSS Modules |
| Backend   | Node.js, Express 4  |
| Database  | MongoDB + Mongoose  |
| Dev Tools | Nodemon, Concurrently |
| Fonts     | Google Fonts (Cormorant Garamond, DM Sans) |

---

## 🚀 Deploying to Production

### Build the React app:
```bash
cd client && npm run build
```

### Serve static files from Express (add to `server/index.js`):
```js
const path = require('path');
app.use(express.static(path.join(__dirname, '../client/build')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../client/build/index.html')));
```

### Deploy options:
- **Render.com** — Free tier, supports full-stack Node apps
- **Railway.app** — Easy MongoDB + Node deployment
- **Vercel** (frontend) + **Render** (backend) — Separate deployments

---

## ✅ Homepage Sections Checklist

- [x] Header — Fixed navbar, logo, nav links, cart counter
- [x] Hero — Animated candle, headline, CTA button
- [x] Marquee — Scrolling brand values strip
- [x] Featured Products — 4-column grid, add-to-cart, price
- [x] About / Brand Story — Split layout with candle scene
- [x] Values / Trust Row — 3 benefits with SVG icons
- [x] Newsletter — Email signup with live API integration
- [x] Footer — 4-column links, social icons, copyright
- [x] Mobile responsive — All breakpoints handled
- [x] Animated candle flames — Pure CSS, no images needed

---

*Made with 🕯️ for Lumo Candles Intern Assessment*
