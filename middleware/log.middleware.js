import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Handles ES module __filename and __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LogMiddleware = (req, res, next) => {
  const log = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`;
  const logFile = path.join(__dirname, "../logs/request.log");

  fs.appendFile(logFile, log, (err) => {
    if (err) console.error("Fail to log error ", err);
  });
  next();
};

export default LogMiddleware;