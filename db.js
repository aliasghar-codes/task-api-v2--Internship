import database from "better-sqlite3";

const db = new database("tasks.db");

db.pragma("journal_mode = WAL");

export default db