import userSchema from "./user.schema.js";
import { User } from "./user.types.js";

const getAllUsers = () => userSchema.findAll();

const createUser = (user: User) => userSchema.create(user);

const replaceUser = (
    user: User, prev_id: number
) => userSchema.update(user, { where: { id: prev_id } });

const updateUser = (user: User) => userSchema.update(user, { where: { id: user.id } });;

const deleteUser = (id: string) => userSchema.destroy({ where: { id } });

export default {
    getAllUsers,
    createUser,
    replaceUser,
    updateUser,
    deleteUser

}