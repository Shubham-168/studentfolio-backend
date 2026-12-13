import {z} from 'zod';

export const createChildSchema = z.object({
    firstName: z.string().trim().min(1, "First name is required"),
    lastName: z.string().trim().min(1, "Last name is required"),

    dateOfBirth: z.coerce.date(),

    gender: z.string().trim().min(1, "Gender is required"),

    bloodGroup: z.string().trim().optional(),
    schoolName: z.string().trim().optional(),
    className: z.string().trim().optional(),
    section: z.string().trim().optional(),
    rollNumber: z.string().trim().optional(),
    photo: z.string().trim().optional(),
}).strict();

export type CreateChildInput = z.infer<typeof createChildSchema>;