import { Prisma } from '@prisma/client';
import prisma from '../config/database';
import {
  Student,
  CreateStudentRequest,
  UpdateStudentRequest,
  StudentFilters,
  StudentsResponse,
} from '../../shared/types';

export class StudentService {
  async createStudent(data: CreateStudentRequest): Promise<Student> {
    return await prisma.student.create({
      data: {
        ...data,
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null,
      },
    });
  }

  async getStudents(filters: StudentFilters): Promise<StudentsResponse> {
    const {
      search,
      isActive,
      sortBy = 'firstName',
      sortOrder = 'asc',
      page = 1,
      limit = 10,
    } = filters;

    const skip = (page - 1) * limit;

    // Build where clause
    const where: Prisma.StudentWhereInput = {};

    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (typeof isActive === 'boolean') {
      where.isActive = isActive;
    }

    // Build orderBy clause
    const orderBy: Prisma.StudentOrderByWithRelationInput = {
      [sortBy]: sortOrder,
    };

    const [students, total] = await Promise.all([
      prisma.student.findMany({
        where,
        orderBy,
        skip,
        take: limit,
      }),
      prisma.student.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      students,
      total,
      page,
      limit,
      totalPages,
    };
  }

  async getStudentById(id: string): Promise<Student | null> {
    return await prisma.student.findUnique({
      where: { id },
    });
  }

  async updateStudent(id: string, data: UpdateStudentRequest): Promise<Student> {
    const updateData: Prisma.StudentUpdateInput = { ...data };
    
    if (data.dateOfBirth !== undefined) {
      updateData.dateOfBirth = data.dateOfBirth ? new Date(data.dateOfBirth) : null;
    }

    return await prisma.student.update({
      where: { id },
      data: updateData,
    });
  }

  async deleteStudent(id: string): Promise<Student> {
    return await prisma.student.delete({
      where: { id },
    });
  }

  async getStudentStats() {
    const [total, active, inactive] = await Promise.all([
      prisma.student.count(),
      prisma.student.count({ where: { isActive: true } }),
      prisma.student.count({ where: { isActive: false } }),
    ]);

    return {
      total,
      active,
      inactive,
    };
  }
}