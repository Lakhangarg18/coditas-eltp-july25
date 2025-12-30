import userSchema from "./user.schema.js";
import { User } from "./user.types.js";


const getAllUsers = () => userSchema.getAll();

const createUser = (user: User) => userSchema.create(user);

export default {
    getAllUsers,
    createUser
}