import z from "zod";

export const userSchema = z.object({
    id: z.uuidv4(),
    name: z.string(),
    username: z.string(),
    email: z.string(),
    password: z.string()
});

export type zUser = z.infer<typeof userSchema>
