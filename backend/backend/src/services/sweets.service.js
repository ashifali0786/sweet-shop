const db = require('../db');

async function listSweets({ q, category, minPrice, maxPrice, limit = 50 }) {
  let sql = 'select * from sweets where 1=1';
  const params = [];
  if (q) { params.push(`%${q}%`); sql += ` and name ilike $${params.length}`; }
  if (category) { params.push(category); sql += ` and category = $${params.length}`; }
  if (minPrice) { params.push(minPrice); sql += ` and price_cents >= $${params.length}`; }
  if (maxPrice) { params.push(maxPrice); sql += ` and price_cents <= $${params.length}`; }
  params.push(limit);
  sql += ` order by created_at desc limit $${params.length}`;
  const res = await db.query(sql, params);
  return res.rows;
}

async function getSweet(id) {
  const res = await db.query('select * from sweets where id = $1', [id]);
  return res.rows[0];
}

async function createSweet({ name, category, price_cents, quantity, description }) {
  const res = await db.query(
    'insert into sweets (name, category, price_cents, quantity, description) values ($1,$2,$3,$4,$5) returning *',
    [name, category, price_cents, quantity, description]
  );
  return res.rows[0];
}

async function updateSweet(id, fields) {
  const sets = [];
  const params = [];
  let i = 1;
  for (const key of Object.keys(fields)) {
    sets.push(`${key} = $${i++}`);
    params.push(fields[key]);
  }
  params.push(id);
  const sql = `update sweets set ${sets.join(', ')} where id = $${i} returning *`;
  const res = await db.query(sql, params);
  return res.rows[0];
}

async function deleteSweet(id) {
  await db.query('delete from sweets where id = $1', [id]);
  return true;
}

// purchase: atomic decrement
async function purchaseSweet(userId, sweetId, quantity) {
  return db.pool.connect().then(async client => {
    try {
      await client.query('BEGIN');
      const r = await client.query('select quantity, price_cents from sweets where id = $1 for update', [sweetId]);
      if (r.rowCount === 0) throw new Error('not found');
      const { quantity: available, price_cents } = r.rows[0];
      if (available < quantity) throw new Error('not enough stock');
      const newQty = available - quantity;
      await client.query('update sweets set quantity = $1 where id = $2', [newQty, sweetId]);
      const total = price_cents * quantity;
      await client.query(
        'insert into purchases (user_id, sweet_id, quantity, price_cents_at_purchase, total_cents) values ($1,$2,$3,$4,$5)',
        [userId, sweetId, quantity, price_cents, total]
      );
      await client.query('COMMIT');
      client.release();
      return { success: true, remaining: newQty, total_cents: total };
    } catch (err) {
      await client.query('ROLLBACK').catch(()=>{});
      client.release();
      throw err;
    }
  });
}

module.exports = { listSweets, getSweet, createSweet, updateSweet, deleteSweet, purchaseSweet };
