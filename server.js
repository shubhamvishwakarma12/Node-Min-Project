import express from "express";
import publicroute from "./routes/public.route.js";
import privateroute from "./routes/private.route.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import LogMiddleware from "./middleware/log.middleware.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (!fs.existsSync(path.join(__dirname,"logs"))) {
    fs.mkdirSync(path.join(__dirname,"logs"));
}

const app = express();
let port = 3000;

//inbuild middleware
app.use(express.json());

//global custom middleware
app.use(LogMiddleware);

app.use("/public",publicroute);
app.use("/private",privateroute);

app.listen(port,()=>{
console.log(`Server is running on http://localhost:${port}`);
});