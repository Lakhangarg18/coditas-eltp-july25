import { DataTypes, Model } from "sequelize";
import { connection } from "../connections/pg.connection.js";
import { User } from "./user.types.js";

const UserSchema = connection.define<Model<User, User>, User>("User", {
    id: {
        primaryKey: true,
        autoIncrement: true,
        type: DataTypes.INTEGER
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    age: {
        type: DataTypes.INTEGER,
    }
}, {
    tableName: 'users'
})

// class UserSchema {
//     private static users: User[] = [];

//     getAll() {
//         return UserSchema.users;
//     }

//     create(user: User) {
//         UserSchema.users.push(user);
//     }

//     replace(user: User, prev_id: number) {
//         const userIndex = UserSchema.users.findIndex(user => user.id === prev_id);

//         if (userIndex === -1) return false;

//         UserSchema.users.splice(userIndex, 1);

//         UserSchema.users.push(user);

//         return true;
//     }

//     update(user: User) {
//         const { id } = user;
//         const userIndex = UserSchema.users.findIndex(user => user.id === id);

//         if (userIndex === -1) return false;

//         UserSchema.users[userIndex] = { ...UserSchema.users[userIndex], ...user };

//         return true;
//     }

//     delete(id: string) {
//         const userIndex = UserSchema.users.findIndex(user => user.id === parseInt(id));
//         if (userIndex === -1) return false;

//         UserSchema.users.splice(userIndex, 1);

//         return true;
//     }
// }

export default UserSchema;