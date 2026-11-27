import cors from "cors";
import express, { type Application } from "express";
import morgan from "morgan";
import { openAPIRouter } from "../config/open-api-router.ts";
import errorHandler from "../middlewares/error-handler.ts";
import requestLogger from "../middlewares/request-logger.ts";
import router from "../routes/index.ts";
import { corsOptions } from "./cors.ts";

const app: Application = express();

app.set("trust proxy", true);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));
app.use(morgan("dev"));
app.use(requestLogger);
app.use(router);
router.use(openAPIRouter);
app.use(errorHandler());

export default app;
