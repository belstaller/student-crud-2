import React from 'react';
import { useForm } from 'react-hook-form';
import { CreateStudentRequest } from '../../../shared/types';

interface StudentFormProps {
  initialData?: Partial<CreateStudentRequest>;
  onSubmit: (data: CreateStudentRequest) => void;
  isLoading?: boolean;
  submitButtonText?: string;
}

const StudentForm: React.FC<StudentFormProps> = ({
  initialData,
  onSubmit,
  isLoading = false,
  submitButtonText = 'Create Student',
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateStudentRequest>({
    defaultValues: initialData,
  });

  const formatDateForInput = (date?: Date | string | null) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0];
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="form-group">
          <label htmlFor="firstName" className="form-label">
            First Name *
          </label>
          <input
            type="text"
            id="firstName"
            className={`form-input ${errors.firstName ? 'error' : ''}`}
            {...register('firstName', {
              required: 'First name is required',
              maxLength: {
                value: 100,
                message: 'First name must not exceed 100 characters',
              },
            })}
          />
          {errors.firstName && (
            <p className="form-error">{errors.firstName.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="lastName" className="form-label">
            Last Name *
          </label>
          <input
            type="text"
            id="lastName"
            className={`form-input ${errors.lastName ? 'error' : ''}`}
            {...register('lastName', {
              required: 'Last name is required',
              maxLength: {
                value: 100,
                message: 'Last name must not exceed 100 characters',
              },
            })}
          />
          {errors.lastName && (
            <p className="form-error">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email *
        </label>
        <input
          type="email"
          id="email"
          className={`form-input ${errors.email ? 'error' : ''}`}
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Please enter a valid email address',
            },
            maxLength: {
              value: 255,
              message: 'Email must not exceed 255 characters',
            },
          })}
        />
        {errors.email && (
          <p className="form-error">{errors.email.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            className={`form-input ${errors.phone ? 'error' : ''}`}
            {...register('phone', {
              maxLength: {
                value: 20,
                message: 'Phone must not exceed 20 characters',
              },
            })}
          />
          {errors.phone && (
            <p className="form-error">{errors.phone.message}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="dateOfBirth" className="form-label">
            Date of Birth
          </label>
          <input
            type="date"
            id="dateOfBirth"
            className={`form-input ${errors.dateOfBirth ? 'error' : ''}`}
            defaultValue={formatDateForInput(initialData?.dateOfBirth)}
            {...register('dateOfBirth')}
          />
          {errors.dateOfBirth && (
            <p className="form-error">{errors.dateOfBirth.message}</p>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="address" className="form-label">
          Address
        </label>
        <textarea
          id="address"
          rows={3}
          className={`form-input ${errors.address ? 'error' : ''}`}
          {...register('address')}
        />
        {errors.address && (
          <p className="form-error">{errors.address.message}</p>
        )}
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="btn btn-primary"
        >
          {isLoading ? 'Submitting...' : submitButtonText}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;