import { validateToken } from "../utils/token-utils.js"

export const authMiddleware = (req, res, next)=>{
    // const token = req.headers.authorization;
    const token = req.headers["authorization"]; 

    if (token && validateToken(token)) {
        req.user = {name:"Shubham"};
        next();
    }else{
        res.status(401).send({
            message: " Unauthroizade or missing token"
        })
    }
}