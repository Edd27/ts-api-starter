import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { type ZodError, z } from "zod";
import { ServiceResponse } from "./service-response.ts";

export const handleServiceResponse = (
  serviceResponse: ServiceResponse<unknown>,
  response: Response,
) => {
  return response.status(serviceResponse.statusCode).send(serviceResponse);
};

export const validateRequest =
  (schema: z.ZodType) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({ ...req.body, ...req.query, params: req.params });
      next();
    } catch (err) {
      const errorMessage = `Invalid input: ${(err as ZodError).issues.map((e) => `${e.path.join(".")}: ${e.message}`).join(", ")}`;
      const statusCode = StatusCodes.BAD_REQUEST;
      const serviceResponse = ServiceResponse.failure(
        errorMessage,
        null,
        statusCode,
      );
      handleServiceResponse(serviceResponse, res);
    }
  };

export const commonValidations = {
  id: z.string().cuid(),
};
