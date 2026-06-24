import fs from "fs";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "data", "products.json");

export function readProducts() {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

export function writeProducts(products) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(products, null, 2), "utf-8");
}

export function getProductBySlug(slug) {
  const products = readProducts();
  return products.find((p) => p.slug === slug);
}

export function decrementStock(slug, size, qty) {
  const products = readProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) return false;
  const sizeEntry = product.sizes.find((s) => s.size === size);
  if (!sizeEntry || sizeEntry.stock < qty) return false;
  sizeEntry.stock -= qty;
  writeProducts(products);
  return true;
}
