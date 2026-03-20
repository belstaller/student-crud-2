import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import toast from 'react-hot-toast';
import { studentApi } from '../utils/api';
import { StudentFilters } from '../../../shared/types';
import StudentTable from '../components/StudentTable';
import SearchAndFilters from '../components/SearchAndFilters';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';

const StudentsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<StudentFilters>({
    page: 1,
    limit: 10,
    sortBy: 'firstName',
    sortOrder: 'asc',
  });

  const { data, isLoading, error } = useQuery(
    ['students', filters],
    () => studentApi.getStudents(filters),
    {
      keepPreviousData: true,
    }
  );

  const deleteStudentMutation = useMutation(studentApi.deleteStudent, {
    onSuccess: () => {
      queryClient.invalidateQueries(['students']);
      queryClient.invalidateQueries('studentStats');
      toast.success('Student deleted successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete student');
    },
  });

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      deleteStudentMutation.mutate(id);
    }
  };

  const handleFiltersChange = (newFilters: StudentFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">Failed to load students</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Students</h1>
        <Link to="/students/create" className="btn btn-primary">
          Add New Student
        </Link>
      </div>

      <div className="card">
        <div className="card-body">
          <SearchAndFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
          />

          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <>
              <div className="mb-4 text-sm text-gray-600">
                Showing {data?.students.length || 0} of {data?.total || 0} students
              </div>

              <StudentTable
                students={data?.students || []}
                onDelete={handleDelete}
                isDeleting={deleteStudentMutation.isLoading ? 'loading' : undefined}
              />

              {data && (
                <Pagination
                  currentPage={data.page}
                  totalPages={data.totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentsPage;