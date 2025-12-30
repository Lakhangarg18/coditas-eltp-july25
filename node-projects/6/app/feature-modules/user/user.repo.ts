import { User } from "./user.types.js";


const findOne = (
    user: Partial<User>
) => User.findOne({ where: user })

const createUser = (user: User) => User.create(user);

export default {
    findOne,
    createUser
}