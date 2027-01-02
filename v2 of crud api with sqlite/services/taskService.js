import * as taskRepository from "../repositories/taskRepository.js";

export class ErrorHandler extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}

export const getAllTasks = () => {
    return taskRepository.findAll();
};

export const getTask = async id => {
    const task = await taskRepository.getTask(id);

    if (!task) {
        throw new ErrorHandler("Task not found", 404);
    }

    return task;
};

export const addTask = async (title, done) => {
    if (!title || typeof title !== "string" || title.trim() === "") {
        throw new ErrorHandler("Title is requried", 400);
    }

    if (title !== undefined && title.trim().length > 50) {
        throw new ErrorHandler("Title must be 50 characters or less", 400);
    }

    if (done !== undefined && typeof done !== "boolean") {
        throw new ErrorHandler("Done must be a boolean value", 400);
    }

    const newTask = await taskRepository.addTask(title.trim(), done);

    return newTask;
};

export const updateTask = async (id, title, done) => {
    if (title === undefined && done === undefined) {
        throw new ErrorHandler("Please fill the form", 400);
    }

    if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
        throw new ErrorHandler("Please enter valid title", 400);
    }

    if (title !== undefined && title.trim().length > 50) {
        throw new ErrorHandler("Title must be 50 characters or less", 400);
    }

    if (done !== undefined && typeof done !== "boolean") {
        throw new ErrorHandler("done must be true or false", 400);
    }

    const updateResponse = await taskRepository.updateTask(id, title?.trim() ?? null, done);

    if (!updateResponse) {
        throw new ErrorHandler("Task not found", 404);
    }

    return updateResponse;
};

export const deleteTask = async id => {
    const dbResponse = await taskRepository.deleteTask(id);

    if (!dbResponse) {
        throw new ErrorHandler("Task not found", 404);
    }

    return
};
