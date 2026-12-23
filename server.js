import express from "express";
import db from "./db.js";

const app = express();

app.use(express.json());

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

const data = db.prepare(`SELECT * FROM tasks`).all();
console.log(data)

app.listen(8000, () => console.log("Server is running"));