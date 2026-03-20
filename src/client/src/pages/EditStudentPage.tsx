import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import toast from 'react-hot-toast';
import { studentApi } from '../utils/api';
import { CreateStudentRequest, UpdateStudentRequest } from '../../../shared/types';
import StudentForm from '../components/StudentForm';
import LoadingSpinner from '../components/LoadingSpinner';

const EditStudentPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: student, isLoading, error } = useQuery(
    ['student', id],
    () => studentApi.getStudentById(id!),
    {
      enabled: !!id,
    }
  );

  const updateStudentMutation = useMutation(
    (data: UpdateStudentRequest) => studentApi.updateStudent(id!, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['students']);
        queryClient.invalidateQueries(['student', id]);
        toast.success('Student updated successfully');
        navigate(`/students/${id}`);
      },
      onError: (error: any) => {
        toast.error(error.response?.data?.message || 'Failed to update student');
      },
    }
  );

  const handleSubmit = (data: CreateStudentRequest) => {
    updateStudentMutation.mutate(data);
  };

  if (!id) {
    return <div>Student ID not provided</div>;
  }

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !student) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">Student not found</p>
      </div>
    );
  }

  const initialData = {
    firstName: student.firstName,
    lastName: student.lastName,
    email: student.email,
    phone: student.phone || undefined,
    dateOfBirth: student.dateOfBirth ? new Date(student.dateOfBirth).toISOString().split('T')[0] : undefined,
    address: student.address || undefined,
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Edit Student
        </h1>
        <p className="text-gray-600">
          Update the student information below.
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
            initialData={initialData}
            onSubmit={handleSubmit}
            isLoading={updateStudentMutation.isLoading}
            submitButtonText="Update Student"
          />
        </div>
      </div>
    </div>
  );
};

export default EditStudentPage;