import database from "better-sqlite3";

const db = new database("tasks.db");

db.pragma("journal_mode = WAL");

db.exec(`
    CREATE TABLE IF NOT EXISTS tasks(
        id INTEGER primary key,
        title TEXT NOT NULL CHECK (length(title) <= 50),
        done BOOLEAN DEFAULT 0
    )
`);

const { total } = db.prepare(`SELECT COUNT(*) AS total FROM tasks`).get();

if(total === 0){
    db.prepare(`INSERT INTO tasks (title, done) VALUES (?, ?), (?, ?), (?, ?)`)
    .run(
        "This is the first dummy task", 1,  
        "This is the second dummy task", 0,
        "This is the third dummy task", 0
    )
}

export default db