import {
  OpenAPIRegistry,
  OpenApiGeneratorV3,
} from "@asteasolutions/zod-to-openapi";

import { bookRegistry } from "../routes/books.routes.ts";
import { healthCheckRegistry } from "../routes/health-check.routes.ts";
import { ENV } from "./env.ts";

export function generateOpenAPIDocument() {
  const registry = new OpenAPIRegistry([healthCheckRegistry, bookRegistry]);
  const generator = new OpenApiGeneratorV3(registry.definitions);

  return generator.generateDocument({
    openapi: "3.0.0",
    info: {
      version: "1.0.1",
      title: "Swagger API",
    },
    servers: [{ url: `/api/v${ENV.API_VERSION}` }],
    externalDocs: {
      description: "View the raw OpenAPI Specification in JSON format",
      url: "/openapi.json",
    },
  });
}
