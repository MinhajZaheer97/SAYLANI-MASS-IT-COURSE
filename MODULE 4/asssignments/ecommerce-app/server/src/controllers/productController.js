export function createProductController(getDatabase = (req) => req.supabase) {
  return {
    async getProducts(req, res) {
      const { data, error } = await getDatabase(req).rpc("get_my_products");

      if (error) {
        return res.status(500).json({ message: error.message });
      }

      return res.json(data);
    },

    async createProduct(req, res) {
      const { title, price, category } = req.body ?? {};
      const numericPrice = Number(price);

      if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof category !== "string" ||
        !category.trim() ||
        !Number.isFinite(numericPrice) ||
        numericPrice <= 0
      ) {
        return res
          .status(400)
          .json({ message: "Title, category, and a positive price are required." });
      }

      const { data, error } = await getDatabase(req).rpc("create_my_product", {
        p_title: title.trim(),
        p_price: numericPrice,
        p_category: category.trim(),
      });

      if (error) {
        return res.status(500).json({ message: error.message });
      }

      return res.status(201).json(data?.[0]);
    },

    async deleteProduct(req, res) {
      const productId = Number(req.params.id);

      if (!Number.isSafeInteger(productId) || productId <= 0) {
        return res.status(400).json({ message: "Invalid product id." });
      }

      const { data, error } = await getDatabase(req).rpc("delete_my_product", {
        p_product_id: productId,
      });

      if (error) {
        return res.status(500).json({ message: error.message });
      }

      if (!data) {
        return res.status(404).json({ message: "Product not found." });
      }

      return res.json({ id: data });
    },
  };
}
