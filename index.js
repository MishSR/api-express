import express from 'express';
import colors from 'colors';

const app = express();

let tasks = [
  { id: 1, desc: "Estudiar Node.js", status: "done" },
  { id: 2, desc: "Hacer ejercicio", status: "pending" },
  { id: 3, desc: "Leer documentación", status: "done" },
];

app.use(express.json());

app.get('/api/tasks', (req, res) => {
    res.status(200).json(tasks);
});

app.get('/api/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    let task = tasks.find(t => t.id === id);

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            task = tasks[i];
            break;
        }
    }

    if (!task) {
        res.status(404).json({ error: "Tarea no encontrada" });
    } else {
        res.status(200).json(task);
    }
});

app.post('/api/tasks', (req, res) => {
    const { desc, status } = req.body;

    if (!desc || !status) {
        return res.status(400).json({ error: "Description is required" });
    }

    const newTask = {
        id: tasks.length + 1,
        desc,
        status: "pending"
    };
    tasks.push(newTask);
    res.status(201).json({tasks, message: "CREATED"}); 

});

app.listen(3000, () => {
    console.log(colors.cyan("Servidor corriendo en http://localhost:3000"));
});