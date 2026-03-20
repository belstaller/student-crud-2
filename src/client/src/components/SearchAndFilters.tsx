import React from 'react';
import { StudentFilters } from '../../../shared/types';

interface SearchAndFiltersProps {
  filters: StudentFilters;
  onFiltersChange: (filters: StudentFilters) => void;
}

const SearchAndFilters: React.FC<SearchAndFiltersProps> = ({
  filters,
  onFiltersChange,
}) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({
      ...filters,
      search: e.target.value,
      page: 1, // Reset to first page
    });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    onFiltersChange({
      ...filters,
      isActive: value === '' ? undefined : value === 'true',
      page: 1,
    });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, sortOrder] = e.target.value.split('_');
    onFiltersChange({
      ...filters,
      sortBy: sortBy as any,
      sortOrder: sortOrder as any,
      page: 1,
    });
  };

  const handleLimitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({
      ...filters,
      limit: parseInt(e.target.value),
      page: 1,
    });
  };

  const getCurrentSortValue = () => {
    return `${filters.sortBy || 'firstName'}_${filters.sortOrder || 'asc'}`;
  };

  return (
    <div className="flex flex-wrap gap-4 mb-6">
      <div className="flex-1 min-w-64">
        <input
          type="text"
          placeholder="Search students..."
          value={filters.search || ''}
          onChange={handleSearchChange}
          className="form-input"
        />
      </div>
      
      <div className="flex gap-4">
        <select
          value={filters.isActive === undefined ? '' : filters.isActive.toString()}
          onChange={handleStatusChange}
          className="form-input"
        >
          <option value="">All Status</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>

        <select
          value={getCurrentSortValue()}
          onChange={handleSortChange}
          className="form-input"
        >
          <option value="firstName_asc">First Name A-Z</option>
          <option value="firstName_desc">First Name Z-A</option>
          <option value="lastName_asc">Last Name A-Z</option>
          <option value="lastName_desc">Last Name Z-A</option>
          <option value="email_asc">Email A-Z</option>
          <option value="email_desc">Email Z-A</option>
          <option value="enrollmentDate_desc">Newest First</option>
          <option value="enrollmentDate_asc">Oldest First</option>
        </select>

        <select
          value={filters.limit || 10}
          onChange={handleLimitChange}
          className="form-input"
        >
          <option value={10}>10 per page</option>
          <option value={25}>25 per page</option>
          <option value={50}>50 per page</option>
          <option value={100}>100 per page</option>
        </select>
      </div>
    </div>
  );
};

export default SearchAndFilters;