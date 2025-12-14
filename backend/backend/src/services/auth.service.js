const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('../db');
const { jwtSecret, jwtExpiresIn } = require('../config');

async function register({ name, email, password }) {
  const hashed = await bcrypt.hash(password, 10);
  const res = await db.query(
    'insert into users (name, email, password_hash) values ($1,$2,$3) returning id, name, email, role',
    [name, email, hashed]
  );
  return res.rows[0];
}

async function login({ email, password }) {
  const res = await db.query('select id, name, email, password_hash, role from users where email = $1', [email]);
  const user = res.rows[0];
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return null;
  const payload = { id: user.id, role: user.role, email: user.email };
  const token = jwt.sign(payload, jwtSecret, { expiresIn: jwtExpiresIn });
  return { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token };
}

function verifyToken(token) {
  try {
    return jwt.verify(token, jwtSecret);
  } catch (e) {
    return null;
  }
}

module.exports = { register, login, verifyToken };
