const {DatabaseSync} = require("node:sqlite");
const db = new DatabaseSync("inventory.db");

db.exec(`
        CREATE TABLE IF NOT EXISTS inventory(
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            price INTEGER NOT NULL,
            purchaseDate TEXT NOT NULL,
            supplier TEXT NOT NULL
        )
    `);

module.exports = db;