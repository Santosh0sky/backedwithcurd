const express = require('express');
const app = express();

// Import routes
const studentsRouter = require('./routes/students');
const coursesRouter = require('./routes/courses');

// Specify the port
const PORT = 3000;

// Home Route
app.get('/', (req, res) => {
  res.send('Welcome to the Student & Course Portal API!');
});

// Mount student routes
app.use('/students', studentsRouter);

// Mount course routes
app.use('/courses', coursesRouter);

// 404 Not Found handler - Must be after all other routes
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
