import express from "express";
import { generatetoken } from "../utils/token-utils.js";


const route = express.Router();


route.get('/generate-token',(req, res)=>{
    const token = generatetoken();
    res.status(200).send({
        message: "Token generated",
        token: token
    })
});

route.get('/',(req, res)=>{

    res.status(200).send({
        message: "Welcome to home page",
    })
});

export default route;