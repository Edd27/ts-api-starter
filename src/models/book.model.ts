import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import type { Prisma } from "../generated/prisma/client.ts";
import { commonValidations } from "../lib/utils.ts";

extendZodWithOpenApi(z);

export type Book = Prisma.BookGetPayload<{}>;

export const BookSchema = z.object({
  id: z.string(),
  description: z.string().optional(),
  title: z.string(),
  author: z.string(),
  publicationYear: z.number(),
  isbn: z.string(),
  genres: z.array(z.string()),
});

export const CreateBookSchema = z
  .object({
    description: z.string().optional(),
    title: z.string(),
    author: z.string(),
    publicationYear: z.number(),
    isbn: z.string(),
    genres: z.array(z.string()),
  })
  .openapi({
    example: {
      title: "Cien años de soledad",
      author: "Gabriel García Márquez",
      publicationYear: 1967,
      description: "La historia de la familia Buendía en Macondo.",
      isbn: "978-0307474728",
      genres: ["Novela", "Realismo mágico"],
    },
  });

export const GetBookSchema = z.object({
  params: z.object({ id: commonValidations.id }),
});
