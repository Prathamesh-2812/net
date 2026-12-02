// Assignment 10: Course Management REST API
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let courses = [
  { id: 1, name: 'Full Stack Web Development', duration: '6 Months', fees: 25000, instructor: 'Prof. Kulkarni' },
  { id: 2, name: 'Node.js & Express Backend', duration: '3 Months', fees: 15000, instructor: 'Prof. Deshmukh' },
];

function validateCourse(body) {
  const { name, duration, fees, instructor } = body;
  if (!name || !duration || !instructor) {
    return 'Name, duration, and instructor are required';
  }
  if (fees === undefined || isNaN(Number(fees)) || Number(fees) <= 0) {
    return 'Fees must be a positive number';
  }
  return null;
}

// GET all courses -> 200
app.get('/api/courses', (req, res) => {
  res.status(200).json({ message: 'Courses fetched', data: courses });
});

// GET course by ID -> 200 / 404
app.get('/api/courses/:id', (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ message: 'Invalid course ID' });
  const course = courses.find((c) => c.id === id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.status(200).json({ message: 'Course fetched', data: course });
});

// POST add course -> 201 / 400
app.post('/api/courses', (req, res) => {
  const error = validateCourse(req.body);
  if (error) return res.status(400).json({ message: error });

  const { id, name, duration, fees, instructor } = req.body;
  const newCourse = {
    id: id !== undefined ? Number(id) : courses.length ? courses[courses.length - 1].id + 1 : 1,
    name: name.trim(),
    duration: duration.trim(),
    fees: Number(fees),
    instructor: instructor.trim(),
  };
  courses.push(newCourse);
  res.status(201).json({ message: 'Course created', data: newCourse });
});

// PUT complete update -> 200 / 400 / 404
app.put('/api/courses/:id', (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ message: 'Invalid course ID' });
  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return res.status(404).json({ message: 'Course not found' });

  const error = validateCourse(req.body);
  if (error) return res.status(400).json({ message: error });

  courses[index] = {
    id,
    name: req.body.name.trim(),
    duration: req.body.duration.trim(),
    fees: Number(req.body.fees),
    instructor: req.body.instructor.trim(),
  };
  res.status(200).json({ message: 'Course updated completely', data: courses[index] });
});

// PATCH partial update -> 200 / 400 / 404
app.patch('/api/courses/:id', (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ message: 'Invalid course ID' });
  const course = courses.find((c) => c.id === id);
  if (!course) return res.status(404).json({ message: 'Course not found' });

  if (req.body.fees !== undefined && (isNaN(Number(req.body.fees)) || Number(req.body.fees) <= 0)) {
    return res.status(400).json({ message: 'Fees must be a positive number' });
  }
  if (req.body.name !== undefined) course.name = String(req.body.name).trim();
  if (req.body.duration !== undefined) course.duration = String(req.body.duration).trim();
  if (req.body.fees !== undefined) course.fees = Number(req.body.fees);
  if (req.body.instructor !== undefined) course.instructor = String(req.body.instructor).trim();
  res.status(200).json({ message: 'Course partially updated', data: course });
});

// DELETE course -> 200 / 404
app.delete('/api/courses/:id', (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ message: 'Invalid course ID' });
  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return res.status(404).json({ message: 'Course not found' });
  const deleted = courses.splice(index, 1)[0];
  res.status(200).json({ message: 'Course deleted', data: deleted });
});

app.listen(PORT, () => {
  console.log(`Course Server running on port ${PORT}`);
});
