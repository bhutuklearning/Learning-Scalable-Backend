import express, { type Application } from "express";
import cors from "cors";
import connectDB from "./config/db.js"
import cookieParser from "cookie-parser"
import "./database/index.js"
import userRoutes from "./routes/userRoutes.js"
import { corsUrl, environment, port } from "./config.js"
import todoRoutes from "./routes/todoRoutes.js"
import { errorHandler } from "./middleware/errorMiddleware.js"
import { ENV } from "./config/env.js";
import type { Response, Request, NextFunction } from "express";
import { ApiError, ErrorType } from "./Core/ApiError.js";
import Logger from "./Core/Logger.js";
import { InternalError } from "./Core/CustomError.js";

const PORT = ENV.PORT || 8080;

export const app: Application = express();
//connectDB();

app.use(cors({ origin: ENV.corsUrl, optionsSuccessStatus: 200 }))

app.use(cookieParser());

// Middlewares to parse JSON and urlencoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", userRoutes);
app.use("/api/todo", todoRoutes);

// Error Handling Middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof ApiError) {
        ApiError.handle(err, res);

        if (err.type === ErrorType.INTERNAL) {
            Logger.error(
                `500 - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`
            )
        } else {
            Logger.error(
                `500 - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`
            );
        }
        Logger.error(err.stack);

        if (environment === "development") {
            res.status(500).send({
                message: err.message,
                stack: err.stack,
            })
        }
    }

    ApiError.handle(new InternalError(), res)
});

// Starting server
// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
//     Logger.info(`It is running on port number: ${PORT}`);
// });

export default app;