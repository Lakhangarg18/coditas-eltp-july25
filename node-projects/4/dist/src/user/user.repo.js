import userSchema from "./user.schema.js";
const getAllUsers = () => userSchema.findAll();
const createUser = (user) => userSchema.create(user);
const replaceUser = (user, prev_id) => userSchema.update(user, { where: { id: prev_id } });
const updateUser = (user) => userSchema.update(user, { where: { id: user.id } });
;
const deleteUser = (id) => userSchema.destroy({ where: { id } });
export default {
    getAllUsers,
    createUser,
    replaceUser,
    updateUser,
    deleteUser
};
