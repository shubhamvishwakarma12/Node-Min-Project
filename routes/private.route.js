import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";

const route = express.Router();

route.get("/dashboard", authMiddleware, (req, res)=>{

    res.status(200).send({
        message: `Welcome to Dashboard ${req.user.name}`
    })

});

export default route;