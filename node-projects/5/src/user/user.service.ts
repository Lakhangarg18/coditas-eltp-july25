import userRepo from "./user.repo.js";
import { User } from "./user.types.js";

const getAllUsers = () => userRepo.getAllUsers();

const createUser = (user: User) => {
    userRepo.createUser(user);
    return "User Created Successfully";
}

export default {
    getAllUsers,
    createUser
}