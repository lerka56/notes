// backend/server.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 7070;

app.use(cors());
app.use(express.json());

let notes = [
  { id: 1, content: 'Изучить React' },
  { id: 2, content: 'Сделать CRUD приложение' },
  { id: 3, content: 'Написать документацию' }
];

let nextId = 4;

// GET все заметки
app.get('/notes', (req, res) => {
  res.json(notes);
});

// POST новая заметка
app.post('/notes', (req, res) => {
  const { content } = req.body;
  
  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'Content is required' });
  }
  
  const newNote = {
    id: nextId++,
    content: content.trim()
  };
  
  notes.push(newNote);
  res.status(201).json(newNote);
});

// DELETE заметка
app.delete('/notes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const noteIndex = notes.findIndex(note => note.id === id);
  
  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }
  
  notes.splice(noteIndex, 1);
  res.status(200).json({ message: 'Note deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});