# IndustryHub Backend API

Node.js + Express REST API for the IndustryHub B2B industrial marketplace.

---

## Tech Stack

| Layer       | Technology                  |
|-------------|-----------------------------|
| Runtime     | Node.js                     |
| Framework   | Express.js                  |
| Database    | PostgreSQL via Supabase      |
| Auth        | JWT (jsonwebtoken)          |
| Passwords   | bcryptjs                    |
| Email       | Resend                      |
| Hosting     | Railway / Render            |

---

## Project Structure

```
industryhub-backend/
├── config/
│   └── supabase.js          # Supabase client
├── src/
│   ├── index.js             # App entry point
│   ├── middleware/
│   │   └── auth.js          # JWT middleware
│   ├── controllers/
│   │   ├── categories.controller.js
│   │   ├── products.controller.js
│   │   ├── vendors.controller.js
│   │   ├── cart.controller.js
│   │   ├── rfq.controller.js
│   │   ├── auth.controller.js
│   │   ├── buyer.controller.js
│   │   └── search.controller.js
│   ├── routes/
│   │   ├── categories.js
│   │   ├── products.js
│   │   ├── vendors.js
│   │   ├── cart.js
│   │   ├── rfq.js
│   │   ├── auth.js
│   │   ├── buyer.js
│   │   └── search.js
│   └── utils/
│       ├── response.js      # Standard API response helpers
│       └── email.js         # Resend email helpers
├── schema.sql               # Run first in Supabase
├── seed.sql                 # Run second in Supabase
├── .env.example             # Copy to .env and fill in
├── package.json
└── README.md
```

---

## Setup Guide

### Step 1 — Supabase

1. Go to https://supabase.com and create a free project
2. Go to **SQL Editor → New Query**
3. Paste and run `schema.sql` → click Run
4. Paste and run `seed.sql` → click Run
5. Go to **Settings → API** and copy:
   - Project URL
   - service_role key (not anon key)

### Step 2 — Environment Variables

```bash
cp .env.example .env
```

Fill in your `.env`:
```
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
JWT_SECRET=any-long-random-string
JWT_EXPIRES_IN=7d
PORT=5000
NODE_ENV=development
RESEND_API_KEY=your-resend-api-key
EMAIL_FROM=noreply@yourdomain.com
FRONTEND_URL=http://localhost:3000
```

### Step 3 — Install and Run

```bash
npm install
npm run dev     # development (with nodemon)
npm start       # production
```

API will be live at: http://localhost:5000

### Step 4 — Test

```bash
curl http://localhost:5000/api/health
# → { "success": true, "message": "IndustryHub API is running" }

curl http://localhost:5000/api/categories
# → All 8 categories with subcategories

curl http://localhost:5000/api/products/featured
# → Featured products

curl http://localhost:5000/api/products?category=cutting-tools&page=1&limit=10
# → Paginated cutting tools
```

---

## Complete API Reference

### Health
| Method | Endpoint       | Auth | Description    |
|--------|----------------|------|----------------|
| GET    | /api/health    | None | Health check   |

### Categories
| Method | Endpoint                  | Auth | Description                     |
|--------|---------------------------|------|---------------------------------|
| GET    | /api/categories           | None | All categories + subcategories  |
| GET    | /api/categories/:slug     | None | Single category                 |

### Products
| Method | Endpoint                  | Auth | Description                     |
|--------|---------------------------|------|---------------------------------|
| GET    | /api/products             | None | Product listing with filters    |
| GET    | /api/products/featured    | None | Featured products (home page)   |
| GET    | /api/products/:slug       | None | Full product detail             |

**Product query params:**
- `category` — category slug (e.g. `cutting-tools`)
- `subcategory` — subcategory slug (e.g. `end-mills`)
- `vendor` — vendor slug
- `featured` — `true` / `false`
- `page` — default `1`
- `limit` — default `20`
- `sort` — `created_at` | `price_asc` | `price_desc` | `rating`

### Vendors
| Method | Endpoint                  | Auth | Description                     |
|--------|---------------------------|------|---------------------------------|
| GET    | /api/vendors              | None | All vendors with product count  |
| GET    | /api/vendors/:slug        | None | Vendor profile + products       |

**Vendor query params:**
- `category` — filter vendor products by category

### Cart
| Method | Endpoint            | Auth          | Description                          |
|--------|---------------------|---------------|--------------------------------------|
| POST   | /api/cart/session   | None          | Create guest session (returns UUID)  |
| GET    | /api/cart           | Optional      | View cart (guest or buyer)           |
| POST   | /api/cart           | Optional      | Add item to cart                     |
| PATCH  | /api/cart/:id       | Optional      | Update item quantity                 |
| DELETE | /api/cart/:id       | Optional      | Remove item from cart                |
| DELETE | /api/cart           | Optional      | Clear entire cart                    |
| POST   | /api/cart/merge     | Required      | Merge guest cart into buyer cart     |

**Guest Cart Flow:**
1. On first page load, call `POST /api/cart/session`
2. Store the returned `session_id` in `localStorage`
3. Send it as `X-Guest-Session: <session_id>` header with every cart request
4. When buyer logs in, call `POST /api/cart/merge` with `{ guest_session_id }` and Authorization header

### RFQ
| Method | Endpoint            | Auth          | Description                          |
|--------|---------------------|---------------|--------------------------------------|
| POST   | /api/rfq            | Optional      | Submit RFQ (no account needed)       |
| GET    | /api/rfq            | Required      | Buyer's RFQ history                  |
| GET    | /api/rfq/:id        | Required      | Single RFQ detail                    |

**RFQ POST body:**
```json
{
  "category_id": 1,
  "product_id": null,
  "requirement": "Need 500 pcs of 6mm carbide end mills",
  "quantity": "500 pieces",
  "needed_by": "2024-03-31",
  "company_name": "XYZ Manufacturing Pvt Ltd",
  "gst_number": "24XXXXX1234Y1Z5",
  "contact_name": "Rajesh Patel",
  "phone": "9876543210",
  "email": "rajesh@xyzmanufacturing.com"
}
```

### Auth
| Method | Endpoint            | Auth     | Description           |
|--------|---------------------|----------|-----------------------|
| POST   | /api/auth/register  | None     | Buyer registration    |
| POST   | /api/auth/login     | None     | Buyer login           |
| POST   | /api/auth/logout    | Required | Logout                |

**Register body:**
```json
{
  "name": "Rajesh Patel",
  "email": "rajesh@example.com",
  "password": "securepass123",
  "phone": "9876543210",
  "company_name": "XYZ Manufacturing",
  "gst_number": "24XXXXX1234Y1Z5"
}
```

**Login body:**
```json
{
  "email": "rajesh@example.com",
  "password": "securepass123"
}
```

Both return: `{ token, buyer }` — store token in `localStorage` and send as `Authorization: Bearer <token>`

### Buyer Profile
| Method | Endpoint              | Auth     | Description            |
|--------|-----------------------|----------|------------------------|
| GET    | /api/buyer/profile    | Required | Get buyer profile      |
| PATCH  | /api/buyer/profile    | Required | Update profile         |
| PATCH  | /api/buyer/password   | Required | Change password        |

### Search
| Method | Endpoint                      | Auth | Description                    |
|--------|-------------------------------|------|--------------------------------|
| GET    | /api/search?q=end+mill        | None | Full search (products+vendors) |
| GET    | /api/search/suggestions?q=end | None | Autocomplete suggestions       |

---

## Frontend Integration Notes

### How to call the API from your React app

```javascript
const API_BASE = 'http://localhost:5000/api';

// Get token from localStorage
const token = localStorage.getItem('token');

// Authenticated request
const res = await fetch(`${API_BASE}/buyer/profile`, {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  }
});

// Guest cart request
const sessionId = localStorage.getItem('guest_session_id');
const res = await fetch(`${API_BASE}/cart`, {
  headers: {
    'X-Guest-Session': sessionId,
    'Content-Type': 'application/json',
  }
});
```

### Guest cart setup on first load

```javascript
// In your App.jsx or layout component
useEffect(() => {
  const setupGuestSession = async () => {
    if (!localStorage.getItem('guest_session_id') && !localStorage.getItem('token')) {
      const res  = await fetch(`${API_BASE}/cart/session`, { method: 'POST' });
      const data = await res.json();
      localStorage.setItem('guest_session_id', data.data.session_id);
    }
  };
  setupGuestSession();
}, []);
```

---

## Deploy to Railway

1. Push this folder to a GitHub repo
2. Go to https://railway.app → New Project → Deploy from GitHub
3. Select the repo
4. Add environment variables from `.env`
5. Railway auto-detects Node.js and deploys
6. Copy the Railway URL and set it as your frontend's `VITE_API_URL`

---
