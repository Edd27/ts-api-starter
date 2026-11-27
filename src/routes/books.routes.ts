import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import express, { type Router } from "express";
import { z } from "zod";
import { createApiResponse } from "../config/open-api-res-builders.ts";
import { BookController } from "../controllers/book.controller.ts";
import { validateRequest } from "../lib/utils.ts";
import {
  BookSchema,
  CreateBookSchema,
  GetBookSchema,
} from "../models/book.model.ts";

export const bookRegistry = new OpenAPIRegistry();

export const bookRouter: Router = express.Router();

bookRegistry.register("Book", BookSchema);

bookRegistry.registerPath({
  method: "get",
  path: "/books",
  tags: ["Book"],
  responses: createApiResponse(z.array(BookSchema), "Success"),
});

bookRouter.get("/", BookController.getBooks);

bookRegistry.registerPath({
  method: "get",
  path: "/books/{id}",
  tags: ["Book"],
  request: { params: GetBookSchema.shape.params },
  responses: createApiResponse(BookSchema, "Success"),
});

bookRouter.get("/:id", validateRequest(GetBookSchema), BookController.getBook);

bookRegistry.registerPath({
  method: "post",
  path: "/books",
  tags: ["Book"],
  request: {
    body: {
      required: true,
      content: { "application/json": { schema: CreateBookSchema } },
    },
  },
  responses: createApiResponse(BookSchema, "Success"),
});

bookRouter.post(
  "/",
  validateRequest(CreateBookSchema),
  BookController.createBook,
);
