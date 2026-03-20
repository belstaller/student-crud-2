import React from 'react';
import { Link } from 'react-router-dom';
import { Student } from '../../../shared/types';

interface StudentTableProps {
  students: Student[];
  onDelete: (id: string) => void;
  isDeleting?: string;
}

const StudentTable: React.FC<StudentTableProps> = ({
  students,
  onDelete,
  isDeleting,
}) => {
  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString();
  };

  if (students.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No students found.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Date of Birth</th>
            <th>Status</th>
            <th>Enrolled</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td className="font-medium">
                {student.firstName} {student.lastName}
              </td>
              <td>{student.email}</td>
              <td>{student.phone || 'N/A'}</td>
              <td>
                {student.dateOfBirth ? formatDate(student.dateOfBirth) : 'N/A'}
              </td>
              <td>
                <span
                  className={`status-badge ${
                    student.isActive ? 'status-active' : 'status-inactive'
                  }`}
                >
                  {student.isActive ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td>{formatDate(student.enrollmentDate)}</td>
              <td>
                <div className="flex gap-2">
                  <Link
                    to={`/students/${student.id}`}
                    className="btn btn-sm btn-secondary"
                  >
                    View
                  </Link>
                  <Link
                    to={`/students/${student.id}/edit`}
                    className="btn btn-sm btn-primary"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => onDelete(student.id)}
                    disabled={isDeleting === student.id}
                    className="btn btn-sm btn-error"
                  >
                    {isDeleting === student.id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;