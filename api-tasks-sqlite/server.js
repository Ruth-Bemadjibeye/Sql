const express = require('express');
const sequelize = require('./models/index');
const Task = require('./models/Task');

const app = express();
app.use(express.json());
app.get('/', (req, res) => {
  res.send('Bienvenue sur l’API de gestion des tâches avec SQLite ');
});


sequelize.sync().then(() => {
  console.log('Base SQLite prête .000000');
});

app.post('/tasks', async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/tasks', async (req, res) => {
  const tasks = await Task.findAll();
  res.json(tasks);
});

app.put('/tasks/:id', async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: 'Tâche non trouvée' });
  await task.update(req.body);
  res.json(task);
});

app.delete('/tasks/:id', async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: 'Tâche non trouvée' });
  await task.destroy();
  res.json({ message: 'Tâche supprimée' });
});

app.listen(3000, () => console.log('API disponible sur http://localhost:3000'));
