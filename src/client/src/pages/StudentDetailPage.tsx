import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import toast from 'react-hot-toast';
import { studentApi } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';

const StudentDetailPage: React.FC = () => {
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

  const deleteStudentMutation = useMutation(studentApi.deleteStudent, {
    onSuccess: () => {
      queryClient.invalidateQueries(['students']);
      queryClient.invalidateQueries('studentStats');
      toast.success('Student deleted successfully');
      navigate('/students');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete student');
    },
  });

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      deleteStudentMutation.mutate(id!);
    }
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
        <Link to="/students" className="btn btn-primary mt-4">
          Back to Students
        </Link>
      </div>
    );
  }

  const formatDate = (date: Date | string | null) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div>
      <div className="mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {student.firstName} {student.lastName}
            </h1>
            <div className="flex items-center gap-2">
              <span
                className={`status-badge ${
                  student.isActive ? 'status-active' : 'status-inactive'
                }`}
              >
                {student.isActive ? 'Active' : 'Inactive'}
              </span>
              <span className="text-gray-500 text-sm">
                Student ID: {student.id}
              </span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Link to="/students" className="btn btn-secondary">
              Back to Students
            </Link>
            <Link to={`/students/${student.id}/edit`} className="btn btn-primary">
              Edit Student
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleteStudentMutation.isLoading}
              className="btn btn-error"
            >
              {deleteStudentMutation.isLoading ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900">
              Personal Information
            </h2>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Name</label>
                <p className="text-gray-900 font-medium">
                  {student.firstName} {student.lastName}
                </p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Email</label>
                <p className="text-gray-900">{student.email}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Phone</label>
                <p className="text-gray-900">{student.phone || 'N/A'}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                <p className="text-gray-900">{formatDate(student.dateOfBirth)}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Address</label>
                <p className="text-gray-900">{student.address || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Academic Information */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900">
              Academic Information
            </h2>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Status</label>
                <div className="mt-1">
                  <span
                    className={`status-badge ${
                      student.isActive ? 'status-active' : 'status-inactive'
                    }`}
                  >
                    {student.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Enrollment Date</label>
                <p className="text-gray-900">{formatDate(student.enrollmentDate)}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Created At</label>
                <p className="text-gray-900">{formatDate(student.createdAt)}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Last Updated</label>
                <p className="text-gray-900">{formatDate(student.updatedAt)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailPage;