import { Sequelize } from "sequelize";
export let connection = new Sequelize(process.env.DB_NAME || "", process.env.DB_USER || "", process.env.DB_PASSWORD || "", {
    dialect: "postgres"
});
export const connectToPG = async () => {
    try {
        await connection.authenticate();
        console.log('CONNECTED TO PG');
    }
    catch (e) {
        console.log(e);
        console.log('COULD NOT CONNECT TO PG DB');
        throw e;
    }
};
