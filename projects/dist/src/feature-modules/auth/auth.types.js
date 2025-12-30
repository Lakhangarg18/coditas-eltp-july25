import { userSchema } from "../user/user.types.js";
export const credentialSchema = userSchema.pick({
    email: true,
    password: true
});
