# AI-Powered Product/Store Search Agent

A Node.js + Express backend that lets users search a product catalog using natural language (e.g. *"something for camping above $100"*). A Groq LLM translates the query into structured filters (`category`, `tags`, `price_max`), which are then executed against a MySQL database via Sequelize.

---

## Tech Stack

- **Runtime:** Node.js (ES Modules) + Express
- **Database:** MySQL + Sequelize (via `mysql2`)
- **Migrations:** Umzug
- **AI:** Groq SDK (LLM tool calling)

---

## Prerequisites

- Node.js ≥ 18
- MySQL ≥ 8
- A free Groq API key from [console.groq.com](https://console.groq.com)

---

## Installation

```bash
git clone <your-repo-url>
cd <project-folder>
npm install
```

---

## Environment Setup

Create a `.env` file in the project root:

```env
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_NAME=storefinder
DB_USER=root
DB_PASSWORD=yourpassword

GROQ_API_KEY=gsk_your_key_here
```

> If your project uses `DATABASE_URL` instead of individual `DB_*` vars, adjust accordingly.

---

## Database Setup

Create the database first:

```bash
mysql -u root -p -e "CREATE DATABASE storefinder CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

### Run Migrations

```bash
npm run db:migrate
```

*Equivalent raw command: `node src/scripts/db.js up`*

### Run Seeders

```bash
npm run db:seed
```

*Equivalent raw command: `node src/scripts/db.js seed`*

### Reset (optional — drops, re-migrates, re-seeds)

```bash
npm run db:reset
```

---

## Running the App

```bash
npm run dev     # development (nodemon)
npm start       # production
```

Server starts on `http://localhost:3000` (or the `PORT` defined in `.env`).

---

## Quick Test

```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "something for a rainy hike under 100"}'
```

**Response:**

```json
{
  "query": "something for a rainy hike under 100",
  "filters": {
    "category": "outdoor",
    "tags": ["waterproof", "hiking", "rain"],
    "price_max": 100
  },
  "count": 2,
  "products": []
}
```

---

## Project Structure

```
src/
├── config/         # database.js, groq.js
├── models/         # User, Store, Product, index.js
├── migrations/     # 001-create-stores.js, 002-create-products.js
├── seeders/        # demo stores + products
├── services/       # groqSearchService.js, emailService.js
├── controllers/    # authController.js, externalApiController.js, searchController.js
├── routes/         # searchRoutes.js, externalApiRoutes.js, authRoutes.js
├── scripts/        # db.js (migrate/seed CLI)
└── app.js          # Express entry
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with nodemon |
| `npm start` | Start production server |
| `npm run db:migrate` | Run all pending migrations |
| `npm run db:migrate:down` | Roll back the last migration |
| `npm run db:seed` | Run seeders |
| `npm run db:seed:down` | Undo seeders |
| `npm run db:reset` | Full reset (down → up → seed) |

---

## Troubleshooting

**MySQL auth error (`ER_ACCESS_DENIED_ERROR`)**
- Double-check `DB_USER` / `DB_PASSWORD` in `.env`.
- On MySQL 8 with `caching_sha2_password`, try creating a user with `mysql_native_password` if `mysql2` refuses to connect.

**Migrations fail with "table already exists"**
- You renamed a migration file that had already run. Umzug tracks migrations by filename — restore the original name or manually clean the `SequelizeMeta` table.

**Groq returns `401 Unauthorized`**
- `GROQ_API_KEY` is missing or malformed. Keys start with `gsk_`.

**Groq returns plain text instead of `tool_calls`**
- The model may have answered directly. Keep `tool_choice: 'auto'` and make the tool `description` explicit, or fall back to JSON mode (`response_format: { type: 'json_object' }`).

**Empty results even though filters look correct**
- `Op.contains` on MySQL JSON requires **all** tags in the filter to match. If you want **any-tag** matching, switch to `Op.overlap` or use per-tag `JSON_CONTAINS` with `Op.or`.

---

## API Endpoints

### Authentication

- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user
- POST /api/auth/forgot-password - Request password reset
- POST /api/auth/reset-password/:token - Reset password
- POST /api/auth/change-password - Change password (protected)

### Profile

- GET /api/profile - Get user profile
- PUT /api/profile - Update user profile
- POST /api/profile/avatar - Upload profile avatar

### Agentic Search

- POST /api/search - run a query or search to get available products based on your search.
