
import { DataTypes } from "sequelize";
import { sequelize } from "../../connections/pg.connection.js";
import { User } from "./user.types.js";

User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING
    },
    email: {
        type: DataTypes.STRING
    },
    password: {
        type: DataTypes.STRING
    },
}, {
    sequelize,
    tableName: 'users',
    modelName: 'User'
});