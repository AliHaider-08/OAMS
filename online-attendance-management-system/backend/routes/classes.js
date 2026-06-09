const express = require('express');
const { body } = require('express-validator');
const { protect, authorize } = require('../middleware/auth');
const {
  createClass,
  getClasses,
  getClassById,
  updateClass,
  deleteClass,
  getTeacherClasses,
  getTeacherStudents,
  assignStudentToClass,
  getClassStudents,
  assignTeacher,
  getClassStats
} = require('../controllers/classController');

const router = express.Router();

const classValidation = [
  body('name').notEmpty().withMessage('Name is required').isLength({ max: 50 }).withMessage('Name cannot exceed 50 characters'),
  body('code').notEmpty().withMessage('Code is required').isLength({ max: 20 }).withMessage('Code cannot exceed 20 characters'),
  body('grade').optional({ nullable: true }).isInt({ min: 1, max: 12 }).withMessage('Grade must be between 1 and 12'),
  body('section').optional({ nullable: true }).isIn(['A', 'B', 'C', 'D', 'E', 'F']).withMessage('Section must be A, B, C, D, E, or F'),
  body('teacher').optional({ nullable: true }),
  body('room').optional({ nullable: true }),
  body('capacity').optional({ nullable: true }).isInt({ min: 1 }).withMessage('Capacity must be at least 1'),
  body('academicYear').optional({ nullable: true })
];

router.post('/', protect, authorize('admin', 'teacher'), classValidation, createClass);
router.get('/', protect, authorize('admin', 'teacher', 'student'), getClasses);
router.get('/teacher/my-classes', protect, authorize('teacher', 'admin'), getTeacherClasses);
router.get('/teacher/students', protect, authorize('teacher', 'admin'), getTeacherStudents);
router.post('/assign-student', protect, authorize('teacher', 'admin'), assignStudentToClass);
router.get('/:id/stats', protect, authorize('admin', 'teacher'), getClassStats);
router.get('/:id', protect, authorize('admin', 'teacher', 'student'), getClassById);
router.get('/:id/students', protect, authorize('admin', 'teacher'), getClassStudents);
router.put('/:id', protect, authorize('admin', 'teacher'), classValidation, updateClass);
router.put('/:id/assign-teacher', protect, authorize('admin', 'teacher'), body('teacher').notEmpty().withMessage('Teacher is required'), assignTeacher);
router.delete('/:id', protect, authorize('admin', 'teacher'), deleteClass);

module.exports = router;
