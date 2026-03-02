import express, { type Application } from "express";
import userRouters from './routes/userRoutes.js'
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app: Application = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../src/views"));
app.use(express.json());
app.use("/", userRouters);


export default app;