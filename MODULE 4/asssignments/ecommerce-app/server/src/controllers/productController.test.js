import assert from "node:assert/strict";
import test from "node:test";
import { createProductController } from "./productController.js";

function createResponse() {
  return {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("lists the signed-in user's products", async () => {
  const products = [{ id: 1, title: "Chappal", price: 3500, category: "shoes" }];
  const supabase = {
    async rpc(functionName) {
      assert.equal(functionName, "get_my_products");
      return { data: products, error: null };
    },
  };
  const response = createResponse();

  await createProductController(() => supabase).getProducts(
    { user: { id: "user-1" }, accessToken: "user-token" },
    response,
  );

  assert.deepEqual(response.body, products);
});

test("creates a product with trimmed text and a numeric price", async () => {
  const inserted = [];
  const product = { id: 2, title: "Ajrak", price: 1800, category: "clothing" };
  const supabase = {
    async rpc(functionName, params) {
      assert.equal(functionName, "create_my_product");
      inserted.push(params);
      return { data: [product], error: null };
    },
  };
  const response = createResponse();

  await createProductController(() => supabase).createProduct(
    {
      body: { title: " Ajrak ", price: "1800", category: " clothing " },
      user: { id: "user-1" },
      accessToken: "user-token",
    },
    response,
  );

  assert.equal(response.statusCode, 201);
  assert.deepEqual(inserted, [
    { p_title: "Ajrak", p_price: 1800, p_category: "clothing" },
  ]);
  assert.deepEqual(response.body, product);
});

test("rejects a product without a positive price", async () => {
  const response = createResponse();
  const controller = createProductController(() => ({
    rpc() {
      assert.fail("Supabase should not be called for invalid input");
    },
  }));

  await controller.createProduct(
    {
      body: { title: "Chappal", price: 0, category: "shoes" },
      user: { id: "user-1" },
      accessToken: "user-token",
    },
    response,
  );

  assert.equal(response.statusCode, 400);
});

test("deletes only the signed-in user's product", async () => {
  let deletedId;
  const supabase = {
    async rpc(functionName, params) {
      assert.equal(functionName, "delete_my_product");
      deletedId = params.p_product_id;
      return { data: 2, error: null };
    },
  };
  const response = createResponse();

  await createProductController(() => supabase).deleteProduct(
    {
      params: { id: "2" },
      user: { id: "user-1" },
      accessToken: "user-token",
    },
    response,
  );

  assert.equal(deletedId, 2);
  assert.deepEqual(response.body, { id: 2 });
});
