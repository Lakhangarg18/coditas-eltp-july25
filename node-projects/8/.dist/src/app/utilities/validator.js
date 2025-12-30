const validator = (part)=>(schema)=>{
        return (req, res, next)=>{
            if (schema.every((key)=>req[part].hasOwn(key))) {
                return next();
            }
            next({
                statusCode: 400,
                message: 'BAD REQUEST'
            });
        };
    };
export const body = validator("body");
export const query = validator("query");
export const params = validator("params");
