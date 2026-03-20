import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from 'react-query';
import toast from 'react-hot-toast';
import { studentApi } from '../utils/api';
import { CreateStudentRequest } from '../../../shared/types';
import StudentForm from '../components/StudentForm';

const CreateStudentPage: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createStudentMutation = useMutation(studentApi.createStudent, {
    onSuccess: (student) => {
      queryClient.invalidateQueries(['students']);
      queryClient.invalidateQueries('studentStats');
      toast.success('Student created successfully');
      navigate(`/students/${student.id}`);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create student');
    },
  });

  const handleSubmit = (data: CreateStudentRequest) => {
    createStudentMutation.mutate(data);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Add New Student
        </h1>
        <p className="text-gray-600">
          Fill in the form below to add a new student to the system.
        </p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="text-lg font-semibold text-gray-900">
            Student Information
          </h2>
        </div>
        <div className="card-body">
          <StudentForm
            onSubmit={handleSubmit}
            isLoading={createStudentMutation.isLoading}
            submitButtonText="Create Student"
          />
        </div>
      </div>
    </div>
  );
};

export default CreateStudentPage;