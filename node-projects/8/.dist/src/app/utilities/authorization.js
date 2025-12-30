import jwt from "jsonwebtoken";
const { verify } = jwt;
export const authorize = (req, res, next)=>{
    try {
        const token = req.headers.authorization || "";
        const payload = verify(token, process.env.JWT_SECRET || "");
        next();
    } catch (e) {
        next(e);
    }
};
