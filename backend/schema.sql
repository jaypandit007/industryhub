-- ============================================================
--  IndustryHub — Supabase PostgreSQL Schema
--  Run this in Supabase → SQL Editor → New Query
-- ============================================================


-- ============================================================
--  1. CATEGORIES
-- ============================================================
CREATE TABLE categories (
  id           SERIAL PRIMARY KEY,
  name         TEXT NOT NULL,
  slug         TEXT NOT NULL UNIQUE,
  description  TEXT,
  icon         TEXT,                        -- e.g. "wrench", "settings" etc.
  display_order INT DEFAULT 0
);

-- ============================================================
--  2. SUBCATEGORIES
-- ============================================================
CREATE TABLE subcategories (
  id           SERIAL PRIMARY KEY,
  category_id  INT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  name         TEXT NOT NULL,
  slug         TEXT NOT NULL UNIQUE,
  description  TEXT,
  display_order INT DEFAULT 0
);

-- ============================================================
--  3. VENDORS
-- ============================================================
CREATE TABLE vendors (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  slug          TEXT NOT NULL UNIQUE,
  initials      TEXT NOT NULL,              -- e.g. "PM" for Precision Motion Tech
  location      TEXT NOT NULL,              -- e.g. "Vatva GIDC, Ahmedabad"
  since_year    INT,
  description   TEXT,
  gst_number    TEXT,
  phone         TEXT,
  email         TEXT,
  is_verified   BOOLEAN DEFAULT FALSE,
  rating        NUMERIC(3,1) DEFAULT 0,
  review_count  INT DEFAULT 0,
  specialties   TEXT[],                     -- e.g. ARRAY['Solid Carbide Tooling','CNC Consumables']
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
--  4. PRODUCTS
-- ============================================================
CREATE TABLE products (
  id               SERIAL PRIMARY KEY,
  name             TEXT NOT NULL,
  slug             TEXT NOT NULL UNIQUE,
  brand            TEXT NOT NULL,
  description      TEXT,
  vendor_id        INT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  category_id      INT NOT NULL REFERENCES categories(id),
  subcategory_id   INT NOT NULL REFERENCES subcategories(id),
  base_price       NUMERIC(10,2) NOT NULL,  -- price at MOQ
  moq              INT NOT NULL DEFAULT 1,  -- minimum order quantity
  moq_unit         TEXT NOT NULL DEFAULT 'piece',
  stock_status     TEXT NOT NULL DEFAULT 'ready_stock',
                   -- values: 'ready_stock' | '2_3_days' | '5_7_days' | 'made_to_order'
  rating           NUMERIC(3,1) DEFAULT 0,
  review_count     INT DEFAULT 0,
  is_featured      BOOLEAN DEFAULT FALSE,
  is_active        BOOLEAN DEFAULT TRUE,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
--  5. PRODUCT IMAGES
-- ============================================================
CREATE TABLE product_images (
  id          SERIAL PRIMARY KEY,
  product_id  INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url   TEXT NOT NULL,
  is_primary  BOOLEAN DEFAULT FALSE,
  display_order INT DEFAULT 0
);

-- ============================================================
--  6. PRODUCT SPECS
--     One row per spec field per product
--     e.g. (product_id=1, spec_name='Diameter', spec_value='1.5 mm')
-- ============================================================
CREATE TABLE product_specs (
  id          SERIAL PRIMARY KEY,
  product_id  INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  spec_name   TEXT NOT NULL,
  spec_value  TEXT NOT NULL,
  display_order INT DEFAULT 0
);

-- ============================================================
--  7. PRICE TIERS
--     Handles quantity-break pricing slabs
--     e.g. 1+ → ₹640,  10+ → ₹589,  50+ → ₹538
-- ============================================================
CREATE TABLE price_tiers (
  id              SERIAL PRIMARY KEY,
  product_id      INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  min_quantity    INT NOT NULL,
  price_per_unit  NUMERIC(10,2) NOT NULL
);

-- ============================================================
--  8. BUYERS
--     Stores registered buyer accounts
-- ============================================================
CREATE TABLE buyers (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email         TEXT NOT NULL UNIQUE,
  name          TEXT,
  phone         TEXT,
  company_name  TEXT,
  gst_number    TEXT,
  address       TEXT,
  city          TEXT,
  state         TEXT,
  pincode       TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
--  9. GUEST SESSIONS
--     Tracks guest cart sessions by a browser-generated token
-- ============================================================
CREATE TABLE guest_sessions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),  -- this is the session token
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  expires_at  TIMESTAMPTZ DEFAULT NOW() + INTERVAL '30 days'
);

-- ============================================================
--  10. CART ITEMS
--      Works for both guests (guest_session_id) and
--      logged-in buyers (buyer_id). One or the other is set.
-- ============================================================
CREATE TABLE cart_items (
  id                SERIAL PRIMARY KEY,
  buyer_id          UUID REFERENCES buyers(id) ON DELETE CASCADE,
  guest_session_id  UUID REFERENCES guest_sessions(id) ON DELETE CASCADE,
  product_id        INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity          INT NOT NULL DEFAULT 1,
  added_at          TIMESTAMPTZ DEFAULT NOW(),

  -- enforce: exactly one of buyer_id or guest_session_id must be set
  CONSTRAINT cart_owner_check CHECK (
    (buyer_id IS NOT NULL AND guest_session_id IS NULL) OR
    (buyer_id IS NULL AND guest_session_id IS NOT NULL)
  )
);

-- ============================================================
--  11. RFQ (Request for Quotation)
--      No account needed — buyer_id is optional
-- ============================================================
CREATE TABLE rfqs (
  id              SERIAL PRIMARY KEY,
  buyer_id        UUID REFERENCES buyers(id) ON DELETE SET NULL,  -- NULL if guest
  category_id     INT REFERENCES categories(id),
  product_id      INT REFERENCES products(id),                    -- optional, if from product page
  requirement     TEXT NOT NULL,                                  -- free text: what they need
  quantity        TEXT,                                           -- e.g. "500 pieces"
  needed_by       DATE,
  company_name    TEXT,
  gst_number      TEXT,
  contact_name    TEXT NOT NULL,
  phone           TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'open',
                  -- values: 'open' | 'quoted' | 'closed' | 'cancelled'
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
--  12. INDEXES — for fast lookups
-- ============================================================

-- Products: find by category, subcategory, vendor, featured
CREATE INDEX idx_products_category    ON products(category_id);
CREATE INDEX idx_products_subcategory ON products(subcategory_id);
CREATE INDEX idx_products_vendor      ON products(vendor_id);
CREATE INDEX idx_products_featured    ON products(is_featured) WHERE is_featured = TRUE;
CREATE INDEX idx_products_active      ON products(is_active)   WHERE is_active   = TRUE;

-- Price tiers: always fetched with product
CREATE INDEX idx_price_tiers_product  ON price_tiers(product_id);

-- Product specs: always fetched with product
CREATE INDEX idx_product_specs_product ON product_specs(product_id);

-- Product images: always fetched with product
CREATE INDEX idx_product_images_product ON product_images(product_id);

-- Cart: look up by guest session or buyer
CREATE INDEX idx_cart_guest   ON cart_items(guest_session_id);
CREATE INDEX idx_cart_buyer   ON cart_items(buyer_id);

-- RFQ: look up by buyer or status
CREATE INDEX idx_rfq_buyer    ON rfqs(buyer_id);
CREATE INDEX idx_rfq_status   ON rfqs(status);

-- Subcategories: look up by parent category
CREATE INDEX idx_subcategories_category ON subcategories(category_id);


-- ============================================================
--  13. HELPER VIEW — product listing card
--      Returns everything needed to render a product card
--      in one query (no N+1 joins in the API)
-- ============================================================
CREATE VIEW product_card_view AS
SELECT
  p.id,
  p.name,
  p.slug,
  p.brand,
  p.base_price,
  p.moq,
  p.moq_unit,
  p.stock_status,
  p.rating,
  p.review_count,
  p.is_featured,
  c.name        AS category_name,
  c.slug        AS category_slug,
  sc.name       AS subcategory_name,
  sc.slug       AS subcategory_slug,
  v.name        AS vendor_name,
  v.slug        AS vendor_slug,
  v.is_verified AS vendor_verified,
  -- primary image
  (SELECT image_url FROM product_images
   WHERE product_id = p.id AND is_primary = TRUE
   LIMIT 1)    AS primary_image,
  -- best bulk price (highest quantity tier)
  (SELECT price_per_unit FROM price_tiers
   WHERE product_id = p.id
   ORDER BY min_quantity DESC
   LIMIT 1)    AS best_bulk_price,
  -- best bulk qty
  (SELECT min_quantity FROM price_tiers
   WHERE product_id = p.id
   ORDER BY min_quantity DESC
   LIMIT 1)    AS best_bulk_qty
FROM products p
JOIN categories    c  ON p.category_id    = c.id
JOIN subcategories sc ON p.subcategory_id = sc.id
JOIN vendors       v  ON p.vendor_id      = v.id
WHERE p.is_active = TRUE;


-- ============================================================
--  DONE.
--  Next step → seed data (all static products/vendors into DB)
-- ============================================================
