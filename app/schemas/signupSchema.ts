import { z } from "zod";

export const validateUsername = z
    .string()
    .min(2, 'Username must be atleast 2 characters')
    .max(20, "Username must not be longer then 20 character")
    .regex(/^[a-zA-Z0-9_]+$/, "Username must not contain special characters")


export const signupSchema = z.object({
    username: validateUsername,
    email: z.string().email({
        message: 'Invalid email address'
    }),
    password: z.string()
        .min(6, {
            message: 'password must be atleast 6 characters'
        })
})