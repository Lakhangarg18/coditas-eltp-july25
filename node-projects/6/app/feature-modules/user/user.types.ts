import { Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";

export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
    declare id: CreationOptional<number>
    declare name: string;
    declare email: string;
    declare password: string;
}