import { Sequelize } from "sequelize";
const env = process.env;
export const sequelize = new Sequelize(env.DB_NAME || "", env.DB_USERNAME || "", env.DB_PASSWORD, {
    dialect: "postgres"
});
export const connectToPostgres = async () => {
    try {
        await sequelize.authenticate();
        console.log('CONNECTED TO DATABASE');
    }
    catch (e) {
        console.log(e);
        throw 'COULD NOT CONNECT TO DATABASE';
    }
};
