import { User } from "../user/user.types.js";

export type Credentials = Pick<User, "email" | "password">;