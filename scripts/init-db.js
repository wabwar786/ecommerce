const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function loadSql(fileName) {
  const filePath = path.join(process.cwd(), 'db', fileName);
  let sql = fs.readFileSync(filePath, 'utf8');

  // Railway already provides/selects the database through MYSQL_DATABASE.
  // Remove hardcoded local DB lines so the same SQL works on Railway's default database.
  sql = sql
    .split(/\r?\n/)
    .filter((line) => !/^\s*CREATE\s+DATABASE\b/i.test(line))
    .filter((line) => !/^\s*USE\s+/i.test(line))
    .join('\n')
    .trim();

  return sql;
}

async function main() {
  const connection = await mysql.createConnection({
    host: required('MYSQL_HOST'),
    port: Number(process.env.MYSQL_PORT || 3306),
    user: required('MYSQL_USER'),
    password: required('MYSQL_PASSWORD'),
    database: required('MYSQL_DATABASE'),
    multipleStatements: true
  });

  try {
    console.log('Initializing database schema...');
    await connection.query(loadSql('schema.sql'));

    console.log('Seeding initial stores/categories/products...');
    await connection.query(loadSql('seed.sql'));

    console.log('Database initialization completed.');
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error('Database initialization failed:', error);
  process.exit(1);
});
