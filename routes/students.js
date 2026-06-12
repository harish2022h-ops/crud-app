const express = require('express');
const Student = require('../models/Student');

const router = express.Router();

// READ - List all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.render('students/index', { students, title: 'All Students' });
  } catch (error) {
    res.status(500).render('error', { message: error.message });
  }
});

// CREATE - Show add form
router.get('/new', (req, res) => {
  res.render('students/new', { title: 'Add Student', student: {} });
});

// CREATE - Save new student
router.post('/', async (req, res) => {
  try {
    await Student.create({
      name: req.body.name,
      email: req.body.email,
      course: req.body.course,
      age: req.body.age,
    });
    res.redirect('/students');
  } catch (error) {
    res.status(400).render('students/new', {
      title: 'Add Student',
      student: req.body,
      error: error.message,
    });
  }
});

// READ - View single student
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).render('error', { message: 'Student not found' });
    }
    res.render('students/show', { student, title: student.name });
  } catch (error) {
    res.status(500).render('error', { message: error.message });
  }
});

// UPDATE - Show edit form
router.get('/:id/edit', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).render('error', { message: 'Student not found' });
    }
    res.render('students/edit', { student, title: 'Edit Student' });
  } catch (error) {
    res.status(500).render('error', { message: error.message });
  }
});

// UPDATE - Save changes
router.put('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        email: req.body.email,
        course: req.body.course,
        age: req.body.age,
      },
      { new: true, runValidators: true }
    );
    if (!student) {
      return res.status(404).render('error', { message: 'Student not found' });
    }
    res.redirect('/students');
  } catch (error) {
    res.status(400).render('students/edit', {
      student: { ...req.body, _id: req.params.id },
      title: 'Edit Student',
      error: error.message,
    });
  }
});

// DELETE - Remove student
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).render('error', { message: 'Student not found' });
    }
    res.redirect('/students');
  } catch (error) {
    res.status(500).render('error', { message: error.message });
  }
});

module.exports = router;
