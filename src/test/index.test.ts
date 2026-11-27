import assert from "node:assert/strict";
import { after, describe, it } from "node:test";
import supertest from "supertest";
import { ENV } from "../config/env.ts";
import { server } from "../config/http.ts";
import type { Book } from "../generated/prisma/client.ts";

const API_VERSION = ENV.API_VERSION;
const BASE_URL = `/api/v${API_VERSION}`;

describe(BASE_URL, () => {
  describe("/books", () => {
    const request = supertest.agent(server);

    after(() => {
      server.close();
    });

    const BOOKS_URL = `${BASE_URL}/books`;
    const books: Book[] = [];

    it("[GET] / => should return a list of books", async () => {
      const response = await request.get(BOOKS_URL);

      if (!response.body.data) {
        assert.equal(response.status, 404);
        assert.deepEqual(response.body, {
          success: false,
          message: "No books found",
          data: null,
          statusCode: 404,
        });
        return;
      }

      const { data, ...rest } = response.body;
      assert.equal(response.status, 200);
      assert.ok(Array.isArray(data));
      assert.deepEqual(rest, {
        success: true,
        message: "Books found",
        statusCode: 200,
      });
      books.push(...data);
    });

    it("[GET] /:id => Book not found: should return status 404 and message 'Book not found'", async () => {
      const response = await request.get(
        `${BOOKS_URL}/cm6zfryzl0000n7g7cfkum4sl`,
      );

      assert.equal(response.status, 404);
      assert.deepEqual(response.body, {
        success: false,
        message: "Book not found",
        data: null,
        statusCode: 404,
      });
    });

    it("[GET] /:id => should return status 200 and a book as data", async (t) => {
      if (!books.length) return t.skip("no books in database");

      const response = await request.get(`${BOOKS_URL}/${books[0].id}`);
      const { data, ...rest } = response.body;

      assert.equal(response.status, 200);
      assert.equal(typeof data, "object");
      assert.deepEqual(rest, {
        success: true,
        message: "Book found",
        statusCode: 200,
      });
    });
  });
});
