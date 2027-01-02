import db from "../db.js";

export const findAll = async () => {
    const tasks = db.prepare(`SELECT * FROM tasks`).all();

    return tasks;
};

export const getTask = async id => {
    const task = db.prepare(`SELECT * FROM tasks WHERE id = ?`).get(id);

    return task;
};

export const addTask = async (title, done) => {
    let doneBinary = 0;

    if (done === true) {
        doneBinary = 1;
    }

    const result = db.prepare(`INSERT INTO tasks(title, done) VALUES(?, ?)`).run(title, doneBinary);

    const newTask = db.prepare(`SELECT * FROM tasks WHERE id = ?`).get(result.lastInsertRowid);

    return newTask;
};

export const updateTask = async (id, title, done) => {
    let doneBinary = null;

    if (done === true) {
        doneBinary = 1;
    } else if (done === false) {
        doneBinary = 0;
    }

    const response = db
        .prepare(
            `
		UPDATE tasks
		SET title = COALESCE(?, title),
		done = COALESCE(?, done)
		WHERE id = ?
	`
        )
        .run(title, doneBinary, id);

    if (response.changes === 0) {
        return;
    }

    const updatedTask = db.prepare(`SELECT * FROM tasks WHERE id = ?`).get(id);

    return updatedTask;
};

export const deleteTask = async id => {
    const dbResponse = db.prepare(`DELETE FROM tasks WHERE id = ?`).run(id);

    return dbResponse.changes === 1;
};
