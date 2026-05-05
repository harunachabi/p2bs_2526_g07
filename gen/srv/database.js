const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./flexso.db');

db.serialize(() => {
    db.run("CREATE TABLE IF NOT EXISTS Users (id INTEGER PRIMARY KEY, name TEXT, email TEXT, password TEXT, role TEXT)");
    db.run("INSERT OR IGNORE INTO Users (name, email, password, role) VALUES ('Admin', 'admin@flexso.com', 'admin123', 'HR')");
    console.log("Database 'flexso.db' created successfully!");
});
db.close();