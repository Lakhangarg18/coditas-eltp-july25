import { User } from "./user.types.js";

class UserSchema {
    private static users: User[] = [];

    getAll() {
        return UserSchema.users;
    }

    create(user: User)  {
        UserSchema.users.push(user);
    }
}

export default new UserSchema();