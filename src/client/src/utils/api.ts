import axios from 'axios';
import {
  Student,
  CreateStudentRequest,
  UpdateStudentRequest,
  StudentFilters,
  StudentsResponse,
  ApiResponse,
} from '../../../shared/types';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const studentApi = {
  // Get all students with filters
  getStudents: async (filters: StudentFilters = {}): Promise<StudentsResponse> => {
    const response = await api.get<ApiResponse<StudentsResponse>>('/students', {
      params: filters,
    });
    return response.data.data!;
  },

  // Get student by ID
  getStudentById: async (id: string): Promise<Student> => {
    const response = await api.get<ApiResponse<Student>>(`/students/${id}`);
    return response.data.data!;
  },

  // Create new student
  createStudent: async (data: CreateStudentRequest): Promise<Student> => {
    const response = await api.post<ApiResponse<Student>>('/students', data);
    return response.data.data!;
  },

  // Update student
  updateStudent: async (id: string, data: UpdateStudentRequest): Promise<Student> => {
    const response = await api.put<ApiResponse<Student>>(`/students/${id}`, data);
    return response.data.data!;
  },

  // Delete student
  deleteStudent: async (id: string): Promise<void> => {
    await api.delete(`/students/${id}`);
  },

  // Get student statistics
  getStudentStats: async () => {
    const response = await api.get<ApiResponse<{ total: number; active: number; inactive: number }>>('/students/stats');
    return response.data.data!;
  },
};

export default api;