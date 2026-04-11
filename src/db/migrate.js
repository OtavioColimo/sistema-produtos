const db = require('../config/database');

function migrate() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS produtos (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      nome        TEXT    NOT NULL,
      descricao   TEXT,
      preco       REAL    NOT NULL CHECK(preco >= 0),
      quantidade  INTEGER NOT NULL DEFAULT 0 CHECK(quantidade >= 0),
      categoria   TEXT,
      criado_em   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
    );

    CREATE TABLE IF NOT EXISTS usuarios (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      nome       TEXT    NOT NULL,
      email      TEXT    NOT NULL UNIQUE,
      senha_hash TEXT    NOT NULL,
      role       TEXT    NOT NULL DEFAULT 'user' CHECK(role IN ('admin', 'user')),
      criado_em  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
    );
  `);

  console.log('Banco de dados pronto.');
}

migrate();
