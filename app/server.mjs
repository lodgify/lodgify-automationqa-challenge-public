import express from "express";
import { products, addProduct } from "./src/api/productStore.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// ── GET / ─────────────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.redirect("/api/products");
});

// ── GET /api/products ─────────────────────────────────────────────────────────
// Returns the full list of products.
app.get("/api/products", (req, res) => {
  res.json(products);
});

// ── POST /api/products ────────────────────────────────────────────────────────
// Adds a new product. Required fields: name, description, price (number).
// Optional fields: image (string URL), reviews ({ rating, count }).
app.post("/api/products", (req, res) => {
  const { name, description, price, image, reviews } = req.body;

  if (!name || typeof name !== "string") {
    return res
      .status(400)
      .json({ error: '"name" is required and must be a string.' });
  }
  if (!description || typeof description !== "string") {
    return res
      .status(400)
      .json({ error: '"description" is required and must be a string.' });
  }
  if (typeof price !== "number" || price < 0) {
    return res.status(400).json({
      error: '"price" is required and must be a non-negative number.',
    });
  }

  const created = addProduct({ name, description, price, image, reviews });
  res.status(201).json(created);
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  const base = `http://localhost:${PORT}`;

  console.log(`Server is running at ${base}`);
  console.log(`Available endpoints:`);
  console.log(`GET  ${base}/api/products  - List all products`);
  console.log(`POST ${base}/api/products  - Add a new product`);
});
