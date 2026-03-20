import { Router } from 'express';
import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getStudentStats,
} from '../controllers/studentController';
import { validateRequest, validateQuery } from '../middleware/validation';
import {
  createStudentSchema,
  updateStudentSchema,
  studentQuerySchema,
} from '../validation/studentSchemas';

const router = Router();

// GET /api/students/stats - Get student statistics
router.get('/stats', getStudentStats);

// GET /api/students - Get all students with filtering
router.get('/', validateQuery(studentQuerySchema), getStudents);

// GET /api/students/:id - Get student by ID
router.get('/:id', getStudentById);

// POST /api/students - Create new student
router.post('/', validateRequest(createStudentSchema), createStudent);

// PUT /api/students/:id - Update student
router.put('/:id', validateRequest(updateStudentSchema), updateStudent);

// DELETE /api/students/:id - Delete student
router.delete('/:id', deleteStudent);

export default router;