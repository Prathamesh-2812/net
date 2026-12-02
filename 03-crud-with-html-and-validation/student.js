// Assignment 6: Student Management System (Express + HTML)
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let students = [
  { id: 1, name: 'Rahul Patil', course: 'MCA', marks: 88 },
  { id: 2, name: 'Ananya Deshmukh', course: 'BCA', marks: 92 },
];

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'student.html'));
});

// GET all students -> 200
app.get('/api/students', (req, res) => {
  res.status(200).json({ message: 'Students fetched successfully', data: students });
});

// GET student by ID -> 200 / 404
app.get('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  res.status(200).json({ message: 'Student fetched successfully', data: student });
});

// POST add student -> 201
app.post('/api/students', (req, res) => {
  const { id, name, course, marks } = req.body;
  const newStudent = {
    id: id !== undefined ? Number(id) : students.length ? students[students.length - 1].id + 1 : 1,
    name,
    course,
    marks: Number(marks),
  };
  students.push(newStudent);
  res.status(201).json({ message: 'Student created successfully', data: newStudent });
});

// PUT replace student -> 200 / 404
app.put('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }
  const { name, course, marks } = req.body;
  students[index] = { id, name, course, marks: Number(marks) };
  res.status(200).json({ message: 'Student replaced successfully', data: students[index] });
});

// PATCH update student -> 200 / 404
app.patch('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }
  if (req.body.name !== undefined) student.name = req.body.name;
  if (req.body.course !== undefined) student.course = req.body.course;
  if (req.body.marks !== undefined) student.marks = Number(req.body.marks);
  res.status(200).json({ message: 'Student updated successfully', data: student });
});

// DELETE student -> 200 / 404
app.delete('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }
  const deleted = students.splice(index, 1)[0];
  res.status(200).json({ message: 'Student deleted successfully', data: deleted });
});

app.listen(PORT, () => {
  console.log(`Student Server running on port ${PORT}`);
});
