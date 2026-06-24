import { readProducts, writeProducts } from "../../../lib/products";

function checkAuth(req) {
  const password = req.headers["x-admin-password"];
  return password && password === process.env.ADMIN_PASSWORD;
}

export default function handler(req, res) {
  if (!checkAuth(req)) {
    return res.status(401).json({ error: "Non autorisé" });
  }

  if (req.method === "GET") {
    return res.status(200).json(readProducts());
  }

  if (req.method === "PUT") {
    const { products } = req.body;
    if (!Array.isArray(products)) {
      return res.status(400).json({ error: "Format invalide" });
    }
    writeProducts(products);
    return res.status(200).json({ ok: true });
  }

  res.status(405).json({ error: "Méthode non autorisée" });
}
