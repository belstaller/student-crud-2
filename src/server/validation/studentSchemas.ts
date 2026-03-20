import Joi from 'joi';

export const createStudentSchema = Joi.object({
  firstName: Joi.string().min(1).max(100).required().messages({
    'string.empty': 'First name is required',
    'string.max': 'First name must not exceed 100 characters',
  }),
  lastName: Joi.string().min(1).max(100).required().messages({
    'string.empty': 'Last name is required',
    'string.max': 'Last name must not exceed 100 characters',
  }),
  email: Joi.string().email().max(255).required().messages({
    'string.email': 'Email must be a valid email address',
    'string.empty': 'Email is required',
    'string.max': 'Email must not exceed 255 characters',
  }),
  phone: Joi.string().max(20).optional().allow('').messages({
    'string.max': 'Phone must not exceed 20 characters',
  }),
  dateOfBirth: Joi.date().iso().optional().allow('').messages({
    'date.format': 'Date of birth must be a valid ISO date',
  }),
  address: Joi.string().optional().allow('').messages({
    'string.base': 'Address must be a string',
  }),
});

export const updateStudentSchema = Joi.object({
  firstName: Joi.string().min(1).max(100).optional().messages({
    'string.empty': 'First name cannot be empty',
    'string.max': 'First name must not exceed 100 characters',
  }),
  lastName: Joi.string().min(1).max(100).optional().messages({
    'string.empty': 'Last name cannot be empty',
    'string.max': 'Last name must not exceed 100 characters',
  }),
  email: Joi.string().email().max(255).optional().messages({
    'string.email': 'Email must be a valid email address',
    'string.max': 'Email must not exceed 255 characters',
  }),
  phone: Joi.string().max(20).optional().allow('').messages({
    'string.max': 'Phone must not exceed 20 characters',
  }),
  dateOfBirth: Joi.date().iso().optional().allow('').messages({
    'date.format': 'Date of birth must be a valid ISO date',
  }),
  address: Joi.string().optional().allow('').messages({
    'string.base': 'Address must be a string',
  }),
  isActive: Joi.boolean().optional().messages({
    'boolean.base': 'isActive must be a boolean',
  }),
});

export const studentQuerySchema = Joi.object({
  search: Joi.string().optional().allow(''),
  isActive: Joi.boolean().optional(),
  sortBy: Joi.string().valid('firstName', 'lastName', 'email', 'enrollmentDate').optional(),
  sortOrder: Joi.string().valid('asc', 'desc').optional(),
  page: Joi.number().integer().min(1).optional(),
  limit: Joi.number().integer().min(1).max(100).optional(),
});