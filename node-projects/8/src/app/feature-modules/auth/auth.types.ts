import z from "zod";
import { userSchema } from "../user/user.types.js";

export const credentialSchema = userSchema.pick({ email: true, password: true });

export type Credentials = z.infer<typeof credentialSchema>;



