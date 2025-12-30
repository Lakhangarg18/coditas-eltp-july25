import { Attributes, CreationAttributes, InferAttributes, InferCreationAttributes, Model, ModelAttributes } from "sequelize";
import z from "zod";

export const userSchema = z.object({
    id: z.uuidv4(),
    name: z.string(),
    email: z.string(),
    password: z.string()
});

export type zUser = z.infer<typeof userSchema>

export class User extends Model<zUser, zUser> {
    declare id: string;
    declare name: string;
    declare email: string;
    declare password: string;
}

