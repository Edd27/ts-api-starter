import express from "express";
import { ENV } from "../config/env.ts";
import { bookRouter } from "./books.routes.ts";
import { healthCheckRouter } from "./health-check.routes.ts";

const API_VERSION = ENV.API_VERSION;

const router = express.Router();

router.use(`/api/v${API_VERSION}/books`, bookRouter);
router.use(`/api/v${API_VERSION}/health-check`, healthCheckRouter);

export default router;
