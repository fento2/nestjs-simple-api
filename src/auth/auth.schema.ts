import { email, string, z } from 'zod';

export const signUpSchema = z.object({
  name: string(),
  email: email(),
  username: z
    .string()
    .min(4, 'Username must be at least 4 characters long')
    .regex(/^[A-Za-z0-9]+$/, 'Username can only contain letters and numbers'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one symbol'),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
