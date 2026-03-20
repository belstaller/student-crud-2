import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { studentApi } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';

const HomePage: React.FC = () => {
  const { data: stats, isLoading, error } = useQuery(
    'studentStats',
    studentApi.getStudentStats
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Student Management Dashboard
        </h1>
        <p className="text-gray-600">
          Welcome to the Student CRUD Migration system. Manage student records with ease.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {isLoading ? (
          <div className="col-span-3">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <div className="col-span-3 text-center py-8">
            <p className="text-red-600">Failed to load statistics</p>
          </div>
        ) : (
          <>
            <div className="card">
              <div className="card-body text-center">
                <h3 className="text-3xl font-bold text-blue-600 mb-2">
                  {stats?.total || 0}
                </h3>
                <p className="text-gray-600">Total Students</p>
              </div>
            </div>
            
            <div className="card">
              <div className="card-body text-center">
                <h3 className="text-3xl font-bold text-green-600 mb-2">
                  {stats?.active || 0}
                </h3>
                <p className="text-gray-600">Active Students</p>
              </div>
            </div>
            
            <div className="card">
              <div className="card-body text-center">
                <h3 className="text-3xl font-bold text-red-600 mb-2">
                  {stats?.inactive || 0}
                </h3>
                <p className="text-gray-600">Inactive Students</p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
        </div>
        <div className="card-body">
          <div className="flex flex-wrap gap-4">
            <Link to="/students" className="btn btn-primary">
              View All Students
            </Link>
            <Link to="/students/create" className="btn btn-success">
              Add New Student
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <div className="card-body">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              🎓 Student Management
            </h3>
            <p className="text-gray-600">
              Create, read, update, and delete student records with comprehensive data validation.
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              🔍 Advanced Search
            </h3>
            <p className="text-gray-600">
              Search and filter students by name, email, status, and other criteria with real-time results.
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              📊 Database Migration
            </h3>
            <p className="text-gray-600">
              Built with Prisma ORM for seamless database migrations and schema management.
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              ⚡ Modern Stack
            </h3>
            <p className="text-gray-600">
              Powered by React, TypeScript, Node.js, Express, and PostgreSQL for robust performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;