import { User } from "./user.types.js";
const findUser = (user)=>User.findOne({
        where: user
    });
const createUser = (user)=>User.create(user);
export default {
    findUser,
    createUser
};
