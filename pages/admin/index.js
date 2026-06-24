import { useEffect, useState } from "react";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("ethno_admin_pw");
    if (stored) {
      setPassword(stored);
      loadProducts(stored);
    }
  }, []);

  async function login(e) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (res.ok) {
      sessionStorage.setItem("ethno_admin_pw", password);
      loadProducts(password);
    } else {
      setError("Mot de passe incorrect");
    }
  }

  async function loadProducts(pw) {
    const res = await fetch("/api/admin/products", {
      headers: { "x-admin-password": pw }
    });
    if (res.ok) {
      setProducts(await res.json());
      setAuthed(true);
    } else {
      setError("Non autorisé");
    }
  }

  function updateField(id, field, value) {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  }

  function updateStock(id, size, value) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              sizes: p.sizes.map((s) =>
                s.size === size ? { ...s, stock: parseInt(value) || 0 } : s
              )
            }
          : p
      )
    );
  }

  async function save() {
    setSaved(false);
    const res = await fetch("/api/admin/products", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password
      },
      body: JSON.stringify({ products })
    });
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  }

  function addProduct() {
    const id = `new-${Date.now()}`;
    setProducts((prev) => [
      ...prev,
      {
        id,
        slug: `nouveau-produit-${prev.length + 1}`,
        name: "Nouveau produit",
        category: "Training",
        price: 79,
        currency: "EUR",
        description: "",
        colors: ["Noir"],
        sizes: [
          { size: "S", stock: 0 },
          { size: "M", stock: 0 },
          { size: "L", stock: 0 },
          { size: "XL", stock: 0 }
        ],
        active: true
      }
    ]);
  }

  if (!authed) {
    return (
      <div className="max-w-sm mx-auto px-6 py-28">
        <h1 className="font-display text-xl uppercase tracking-tight mb-6">
          Admin Ethno Studios
        </h1>
        <form onSubmit={login} className="space-y-4">
          <input
            type="password"
            placeholder="Mot de passe admin"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-surface border border-line rounded-sm px-4 py-3 text-sm focus-ring"
          />
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 bg-bone text-ink font-display text-sm uppercase tracking-widest2 rounded-sm hover:bg-gold transition-colors focus-ring"
          >
            Entrer
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-14">
      <div className="flex items-baseline justify-between mb-8">
        <h1 className="font-display text-2xl uppercase tracking-tight">
          Gestion du stock
        </h1>
        <button
          onClick={addProduct}
          className="text-xs uppercase tracking-widest2 border border-line rounded-sm px-4 py-2 hover:border-gold focus-ring"
        >
          + Ajouter un produit
        </button>
      </div>

      <div className="space-y-8">
        {products.map((p) => (
          <div key={p.id} className="border border-line rounded-sm p-6">
            <div className="grid md:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="text-xs text-mute uppercase tracking-widest2">Nom</label>
                <input
                  value={p.name}
                  onChange={(e) => updateField(p.id, "name", e.target.value)}
                  className="w-full bg-surface border border-line rounded-sm px-3 py-2 text-sm mt-1 focus-ring"
                />
              </div>
              <div>
                <label className="text-xs text-mute uppercase tracking-widest2">Slug (URL)</label>
                <input
                  value={p.slug}
                  onChange={(e) => updateField(p.id, "slug", e.target.value)}
                  className="w-full bg-surface border border-line rounded-sm px-3 py-2 text-sm mt-1 focus-ring"
                />
              </div>
              <div>
                <label className="text-xs text-mute uppercase tracking-widest2">Prix (€)</label>
                <input
                  type="number"
                  value={p.price}
                  onChange={(e) => updateField(p.id, "price", parseFloat(e.target.value) || 0)}
                  className="w-full bg-surface border border-line rounded-sm px-3 py-2 text-sm mt-1 focus-ring"
                />
              </div>
              <div className="flex items-end gap-2">
                <label className="text-xs text-mute uppercase tracking-widest2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={p.active}
                    onChange={(e) => updateField(p.id, "active", e.target.checked)}
                  />
                  Visible sur le site
                </label>
              </div>
            </div>

            <label className="text-xs text-mute uppercase tracking-widest2">Description</label>
            <textarea
              value={p.description}
              onChange={(e) => updateField(p.id, "description", e.target.value)}
              className="w-full bg-surface border border-line rounded-sm px-3 py-2 text-sm mt-1 mb-4 focus-ring"
              rows={2}
            />

            <label className="text-xs text-mute uppercase tracking-widest2 block mb-2">
              Stock par taille
            </label>
            <div className="flex gap-4">
              {p.sizes.map((s) => (
                <div key={s.size}>
                  <p className="text-xs text-mute mb-1">{s.size}</p>
                  <input
                    type="number"
                    value={s.stock}
                    onChange={(e) => updateStock(p.id, s.size, e.target.value)}
                    className="w-16 bg-surface border border-line rounded-sm px-2 py-2 text-sm text-center focus-ring"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={save}
        className="mt-8 px-8 py-3 bg-bone text-ink font-display text-sm uppercase tracking-widest2 rounded-sm hover:bg-gold transition-colors focus-ring"
      >
        {saved ? "Enregistré ✓" : "Enregistrer les changements"}
      </button>
    </div>
  );
}
