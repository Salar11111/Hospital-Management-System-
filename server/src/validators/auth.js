import { z } from 'zod';
const emailSchema = z.string().email('Please provide a valid email');
// NOTE: registerSchema intentionally has no `role` field. Public sign-up can
// only create patient accounts; privileged roles are granted exclusively by
// an administrator through the staff management endpoints. Zod strips any
// `role` key sent by the client, and the controller hard-codes ROLES.PATIENT.
const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80),
  email: emailSchema,
  password: z.string().min(6, 'Password must be at least 6 characters').max(100),
  phone: z.string().max(30).optional(),
  gender: z.enum(['Male', 'Female', 'Other', 'Prefer not to say']).optional(),
});
const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
});
const forgotPasswordSchema = z.object({
  email: emailSchema,
});
const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100),
});
export { forgotPasswordSchema, loginSchema, registerSchema, resetPasswordSchema };
