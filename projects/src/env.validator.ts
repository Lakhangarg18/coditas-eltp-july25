import { config } from "dotenv";
import { z } from "zod";

const envSchema = z.object({
    PORT: z.coerce.number(),
    DB_NAME: z.string(),
    DB_USERNAME: z.string(),
    DB_PASSWORD: z.string(),
    JWT_SECRET: z.string()
});

type Env = z.infer<typeof envSchema>;

declare global {
    namespace NodeJS {
        interface ProcessEnv extends Env { 
            abcd: string;
        }
    }
}

export const setupEnv = () => {
    try {
        config();
        envSchema.parse(process.env);
    } catch (e: any) {
        console.log(e);
        throw { message: 'ENVIRONMENT VARIABLES NOT DECLARED CORRECTLY' };
    }
}