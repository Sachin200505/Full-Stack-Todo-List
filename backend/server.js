require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Todo = require('./models/Todo');

const app = express();
app.use(cors());
app.use(express.json());

// connect to MongoDB
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_task';
mongoose.connect(uri)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// routes
app.get('/', (req, res) => res.send('API running'));

app.get('/todos', async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
});

app.post('/todos', async (req, res) => {
  const { text } = req.body;
  if(!text) return res.status(400).json({ error: 'Text required' });
  const todo = new Todo({ text });
  await todo.save();
  res.status(201).json(todo);
});

app.delete('/todos/:id', async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on ${PORT}`));
