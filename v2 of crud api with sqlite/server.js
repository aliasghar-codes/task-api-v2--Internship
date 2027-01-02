import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerDocument from "./openapi.json" with { type: "json" };
import * as taskService from "./services/taskService.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/", (req, res) => {
    return res.status(200).json({
        name: "Task Api",
        version: "2.0",
        endpoints: ["/tasks"],
    });
});

app.get("/health", (req, res) => {
    return res.status(200).json({ status: "ok" });
});

app.get("/tasks", async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();
        return res.status(200).json(tasks);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

app.get("/tasks/:id", async (req, res) => {
    try {
        const { id } = req.params;
    
        if (!id || isNaN(id)) {
            return res.status(400).json({ error: "Please enter valid id" });
        }
    
        const task = await taskService.getTask(id);
    
        return res.status(200).json(task);

    } catch (error) {
        if(error.statusCode < 500){
            return res.status(error.statusCode).json({ error: error.message })
        }
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

app.post("/tasks", async (req, res) => {
    try {
        const { title, done } = req.body ?? {};

        const newTask = await taskService.addTask(title, done);

        return res.status(201).json(newTask);

    } catch (error) {
        if(error.statusCode === 400){
            return res.status(error.statusCode).json({ error: error.message});
        }

        console.log(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

app.put("/tasks/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, done } = req.body ?? {};

        if (!id || isNaN(id)) {
            return res.status(400).json({ error: "Please enter valid id" });
        }

        const updateResponse = await taskService.updateTask(id, title, done);

        return res.status(200).json(updateResponse);

    } catch (error) {
        if(error.statusCode === 400 || error.statusCode === 404){
            return res.status(error.statusCode).json({ error: error.message });
        }

        console.log(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

app.delete("/tasks/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!id || isNaN(id)) {
            return res.status(400).json({ error: "Please enter valid id" });
        }

        await taskService.deleteTask(id);

        return res.status(200).json({ message: "Task deleted successfully" });

    } catch (error) {

        if(error.statusCode < 500){
            return res.status(error.statusCode).json({ error: error.message})
        }

        console.log(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

app.listen(port, () => console.log("Server is running"));
