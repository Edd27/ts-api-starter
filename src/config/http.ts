import { createServer } from "http";
import expressApp from "../lib/express.ts";

export const server = createServer(expressApp);
