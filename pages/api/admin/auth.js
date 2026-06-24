export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { password } = req.body;
  if (password && password === process.env.ADMIN_PASSWORD) {
    // Token très simple : le mot de passe lui-même, revérifié à chaque requête admin.
    // Suffisant pour un mono-utilisateur, à ne pas réutiliser pour un vrai multi-admin.
    return res.status(200).json({ ok: true });
  }
  res.status(401).json({ ok: false, error: "Mot de passe incorrect" });
}
