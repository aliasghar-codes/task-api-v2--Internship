import express from "express";
import db from "./db.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    return res.status(200).json({
        name: "Task Api",
        version: "2.0",
        endpoints: ["/tasks"]
    })
});

app.get("/health", (req, res) => {
    return res.status(200).json({ status: "ok" })
});

app.get("/tasks", (req, res) => {
    try {
        const tasks = db.prepare(`SELECT * FROM tasks`).all();
        return res.status(200).json(tasks);

    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: "Internal Server Error"});
    }
});

app.get("/tasks/:id", (req, res) => {
    try {
        const { id } = req.params;

        if(isNaN(id)){
            return res.status(400).json({ error: "Please enter valid id" })
        }
        
        const task = db.prepare(`SELECT * FROM tasks WHERE id = ?`).get(id);
    
        if(!task){
            return res.status(404).json({ error: "Task not found" });
        }
    
        return res.status(200).json(task)

    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: "Internal Server Error"});
    }
});

app.post("/tasks", (req, res) => {
    try {
        const { title, done } = req.body;
    
        if(!title || typeof(title) !== "string" || title.trim() === ""){
            return res.status(400).json({ error: "title is required"});
        };
        
        let doneBinary = 0

        if(done === true){
            doneBinary = 1
        }

        const newTask = db.prepare(`INSERT INTO tasks(title, done) VALUES(?, ?)`).run(title, doneBinary);

        return res.status(201).json({
            id: newTask.lastInsertRowid,
            title,
            done: doneBinary
        });

    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: "Internal Server Error"});
    }
})

app.listen(8000, () => console.log("Server is running"));