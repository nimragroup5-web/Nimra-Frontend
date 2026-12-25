import { z } from 'zod';

export const signInSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.'),
});

export const authResponseSchema = z.object({
  accessToken: z.string().min(1, 'The login response is missing an access token.'),
  user: z.object({
    email: z.string().email(),
    name: z.string().optional(),
  }),
});
