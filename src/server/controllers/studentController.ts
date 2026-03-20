import { Request, Response, NextFunction } from 'express';
import { StudentService } from '../services/studentService';
import { CreateStudentRequest, UpdateStudentRequest, StudentFilters } from '../../shared/types';

const studentService = new StudentService();

export const createStudent = async (
  req: Request<{}, {}, CreateStudentRequest>,
  res: Response,
  next: NextFunction
) => {
  try {
    const student = await studentService.createStudent(req.body);
    res.status(201).json({
      success: true,
      data: student,
      message: 'Student created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getStudents = async (
  req: Request<{}, {}, {}, StudentFilters>,
  res: Response,
  next: NextFunction
) => {
  try {
    const filters: StudentFilters = {
      search: req.query.search,
      isActive: req.query.isActive ? req.query.isActive === 'true' : undefined,
      sortBy: req.query.sortBy,
      sortOrder: req.query.sortOrder,
      page: req.query.page ? parseInt(req.query.page as string) : 1,
      limit: req.query.limit ? parseInt(req.query.limit as string) : 10,
    };

    const result = await studentService.getStudents(filters);
    res.json({
      success: true,
      data: result,
      message: 'Students retrieved successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getStudentById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const student = await studentService.getStudentById(req.params.id);
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
        errors: ['No student found with the given ID'],
      });
    }

    res.json({
      success: true,
      data: student,
      message: 'Student retrieved successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const updateStudent = async (
  req: Request<{ id: string }, {}, UpdateStudentRequest>,
  res: Response,
  next: NextFunction
) => {
  try {
    const student = await studentService.updateStudent(req.params.id, req.body);
    res.json({
      success: true,
      data: student,
      message: 'Student updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteStudent = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    await studentService.deleteStudent(req.params.id);
    res.json({
      success: true,
      message: 'Student deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getStudentStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const stats = await studentService.getStudentStats();
    res.json({
      success: true,
      data: stats,
      message: 'Student statistics retrieved successfully',
    });
  } catch (error) {
    next(error);
  }
};