import { getStripe } from "../../lib/stripe";
import { decrementStock } from "../../lib/products";

export const config = {
  api: {
    bodyParser: false
  }
};

function buffer(readable) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    readable.on("data", (chunk) => chunks.push(chunk));
    readable.on("end", () => resolve(Buffer.concat(chunks)));
    readable.on("error", reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const stripe = getStripe();
  const sig = req.headers["stripe-signature"];
  const buf = await buffer(req);

  let event;
  try {
    event = stripe.webhooks.constructEvent(buf, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).json({ error: `Signature webhook invalide: ${err.message}` });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    try {
      const items = JSON.parse(session.metadata.items || "[]");
      for (const item of items) {
        decrementStock(item.slug, item.size, item.qty);
      }
    } catch (err) {
      console.error("Erreur mise à jour stock:", err);
    }
  }

  res.status(200).json({ received: true });
}
