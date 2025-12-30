import { InferAttributes, InferCreationAttributes, Model } from "sequelize";

export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
    declare id: string;
    declare name: string;
    declare email: string;
    declare password: string;
}

