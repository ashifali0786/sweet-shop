-- users
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(255),
  email varchar(255) UNIQUE NOT NULL,
  password_hash varchar(255) NOT NULL,
  role varchar(20) NOT NULL DEFAULT 'user',
  created_at timestamptz DEFAULT now()
);

-- sweets
CREATE TABLE IF NOT EXISTS sweets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(255) NOT NULL,
  category varchar(100),
  price_cents integer NOT NULL DEFAULT 0,
  quantity integer NOT NULL DEFAULT 0,
  description text,
  created_at timestamptz DEFAULT now()
);

-- purchases
CREATE TABLE IF NOT EXISTS purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id),
  sweet_id uuid REFERENCES sweets(id),
  quantity integer NOT NULL,
  price_cents_at_purchase integer NOT NULL,
  total_cents integer NOT NULL,
  purchased_at timestamptz DEFAULT now()
);
