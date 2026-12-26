import express from "express";
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './openapi.json' with {type: "json"};
import db from "./db.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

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

        if(!id || isNaN(id)){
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
        const { title, done } = req.body ?? {};
    
        if(!title || typeof(title) !== "string" || title.trim() === ""){
            return res.status(400).json({ error: "Title is required"});
        };

        if(title !== undefined && title.trim().length > 50){
            return res.status(400).json({ error: "Title must be 50 characters or less" })
        };

        if(done !== undefined && typeof(done) !== "boolean"){
            return res.status(400).json({ error: "Done must be true or false" });
        }
        
        let doneBinary = 0;

        if(done === true){
            doneBinary = 1
        }

        const newTask = db.prepare(`INSERT INTO tasks(title, done) VALUES(?, ?)`).run(title.trim(), doneBinary);

        const newlySavedTask = db.prepare(`SELECT * FROM tasks WHERE id = ?`).get(newTask.lastInsertRowid)

        return res.status(201).json(newlySavedTask);

    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: "Internal Server Error"});
    }
});

app.put("/tasks/:id", (req, res) => {
    try{
        const { id } = req.params;
        const { title, done } = req.body ?? {};

        if(!id || isNaN(id)){
            return res.status(400).json({ error: "Please enter valid id" })
        };

        if(title !== undefined && (typeof(title) !== "string" || title.trim() === "")){
            return res.status(400).json({ error: "Please enter valid title" })
        };

        if(title !== undefined && title.trim().length > 50){
            return res.status(400).json({ error: "Title must be 50 characters or less" })
        };

        if(done !== undefined && typeof(done) !== "boolean"){
            return res.status(400).json({ error: "done must be true or false" })
        };

        let doneBinary = null;

        if(done === true){
            doneBinary = 1
        }else if(done === false){
            doneBinary = 0
        }

        const dbResponse = db.prepare(`
            UPDATE tasks 
            SET title = COALESCE(?, title), 
            done = COALESCE(?, done) 
            WHERE id = ?`)
            .run(title?.trim() ?? null, doneBinary, id);

        if(dbResponse.changes === 0){
            return res.status(404).json({ error: "Task not found" })
        };

        const updatedTask = db.prepare(`SELECT * FROM tasks WHERE id = ?`).get(id)

        return res.status(200).json(updatedTask)

    }catch(error){
        console.log(error)
        return res.status(500).json({ error: "Internal Server Error"});
    }
});

app.delete("/tasks/:id", (req, res) => {
    try{
        const { id } = req.params;

        if(!id || isNaN(id)){
            return res.status(400).json({ error: "Please enter valid id" })
        };

        const dbResponse = db.prepare(`DELETE FROM tasks WHERE id = ?`).run(id);

        if(dbResponse.changes === 0){
            return res.status(404).json({ error: "Task not found" })
        }

        return res.status(200).json({ message: "Task deleted successfully" });

    }catch(error){
        console.log(error)
        return res.status(500).json({ error: "Internal Server Error"});
    }
});

app.listen(port, () => console.log("Server is running"));