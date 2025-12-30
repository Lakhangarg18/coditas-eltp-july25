import { User } from "./user.schema.js";


const findUser = (user: Partial<User>) => {
  if (!user || Object.keys(user).length === 0) {
    throw new Error('User search criteria cannot be empty');
  }
  return User.findOne({ where: user });
};

const createUser = (user: User) => {
  if (!user || typeof user !== 'object') {
    throw new Error('Invalid user data provided');
  }
  return User.create(user);
};

export default {
    findUser,
    createUser
}