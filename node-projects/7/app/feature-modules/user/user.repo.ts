import { User } from "./user.types.js";


const findUser = (user: Partial<User>) => User.findOne({ where: user });

const createUser = (user: User) => User.create(user);

export default {
    findUser,
    createUser
}