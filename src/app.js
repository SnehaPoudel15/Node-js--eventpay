import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { errorHandlerMiddleware } from "./middleware/errorhandler.middleware.js";
import NotFound from "./middleware/notfound.middleware.js";
import systemRouter from "./routes/system.route.js";
import eventRouter from "./routes/event.route.js";

const app = express();
app.use(errorHandlerMiddleware);

app.use(express.json());
app.use("/api/v1/system", systemRouter);
app.use("/api/v1/events", eventRouter);

app.use(NotFound);

app.get("/", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Welcome to Event Pay API",
    });
});
export default app;