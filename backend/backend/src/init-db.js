const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const db = require('./db');
const { adminEmail, adminPassword } = require('./config');

async function init() {
  try {
    const sql = fs.readFileSync(path.join(__dirname, 'sql', 'schema.sql'), 'utf8');
    await db.query(sql);
    console.log('schema executed');

    // create admin if not exists
    const res = await db.query('select id from users where email = $1', [adminEmail]);
    if (res.rowCount === 0) {
      const hash = await bcrypt.hash(adminPassword, 10);
      await db.query(
        'insert into users (name, email, password_hash, role) values ($1,$2,$3,$4)',
        ['admin', adminEmail, hash, 'admin']
      );
      console.log('admin user created:', adminEmail);
    } else {
      console.log('admin already exists');
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

init();
