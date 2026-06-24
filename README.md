# Ethno Studios — site e-commerce

Site complet : catalogue, fiches produit (tailles/stock), panier, paiement réel via Stripe,
espace admin pour gérer le stock et les prix.

## ⚠️ À lire avant tout : le point important sur le stock

Ce projet stocke les produits/stock dans `data/products.json`. C'est très simple et
ça fonctionne très bien si tu héberges le site sur une plateforme avec un disque
persistant (Render, Railway, un VPS, etc.).

**Si tu déploies sur Vercel** (le plus simple et gratuit pour démarrer), sache que
Vercel ne garde PAS les fichiers modifiés entre deux requêtes — donc les changements
de stock faits depuis `/admin` ou après une vente seraient perdus à chaque nouveau
déploiement. Pour démarrer et tester tout le tunnel d'achat avec Stripe, ce n'est pas
un problème. Mais avant de vendre pour de vrai en continu sur Vercel, il faudra qu'on
remplace `data/products.json` par une vraie base de données (je recommande Supabase,
gratuit pour ton volume — on pourra faire ce changement ensemble en 30 minutes
quand tu seras prête à passer à l'échelle).

Pour l'instant, le plus simple pour TESTER et VALIDER que tout fonctionne (catalogue,
paiement réel, etc.) : déploie sur **Render** (gratuit, disque persistant) ou lance le
site sur un petit VPS. Les instructions ci-dessous couvrent les deux.

## 1. Créer ton compte Stripe (obligatoire pour encaisser de l'argent)

1. Va sur https://dashboard.stripe.com/register et crée un compte avec tes infos.
2. Une fois connectée, reste en **mode Test** au début (interrupteur en haut à droite).
3. Va dans **Développeurs > Clés API** : copie la "Clé secrète" (commence par `sk_test_...`).
4. Plus tard, quand tu es prête à recevoir de vrais paiements, Stripe te demandera de
   compléter ton profil (numéro d'entreprise ou statut d'indépendante en Belgique,
   IBAN, etc.) pour passer en mode Live. C'est un point à vérifier avec un comptable
   ou le guichet d'entreprises si tu n'as pas encore de statut officiel.

## 2. Installer et lancer le site en local (pour tester avant de mettre en ligne)

```bash
cd ethno-studios
npm install
cp .env.example .env.local
```

Édite `.env.local` et mets :
- `STRIPE_SECRET_KEY` = ta clé secrète Stripe (étape 1)
- `ADMIN_PASSWORD` = un mot de passe de ton choix pour `/admin`
- `STRIPE_WEBHOOK_SECRET` = laisse vide pour l'instant, on le remplit à l'étape 4

Puis :
```bash
npm run dev
```

Le site est sur http://localhost:3000, l'admin sur http://localhost:3000/admin.

Pour tester un vrai paiement en mode Test, utilise la carte Stripe `4242 4242 4242 4242`,
n'importe quelle date future, n'importe quel CVC.

## 3. Mettre le site en ligne

### Option simple : Render (recommandé pour garder le stock persistant)
1. Crée un compte sur https://render.com
2. Mets ton code sur GitHub (je peux t'aider pour ça si besoin).
3. Sur Render : "New > Web Service", connecte ton repo GitHub.
4. Build command : `npm install && npm run build`
5. Start command : `npm run start`
6. Ajoute les variables d'environnement (`STRIPE_SECRET_KEY`, `ADMIN_PASSWORD`,
   `STRIPE_WEBHOOK_SECRET`) dans l'onglet "Environment".
7. Coche l'option disque persistant pour le dossier `data/` (Render propose des "Disks").

### Option Vercel (gratuit, mais relire l'avertissement sur le stock plus haut)
1. Crée un compte sur https://vercel.com, connecte ton repo GitHub.
2. Vercel détecte Next.js automatiquement.
3. Ajoute les mêmes variables d'environnement dans Project Settings > Environment Variables.

## 4. Connecter le webhook Stripe (pour que le stock se mette à jour après chaque vente)

1. Une fois ton site en ligne (tu as une URL, ex: `https://ethnostudios.onrender.com`),
   va sur https://dashboard.stripe.com/test/webhooks
2. "Ajouter un endpoint" → URL : `https://ton-site.com/api/webhook`
3. Sélectionne l'événement `checkout.session.completed`.
4. Copie le "Secret de signature" (`whsec_...`) et mets-le dans `STRIPE_WEBHOOK_SECRET`
   sur ta plateforme d'hébergement (Render/Vercel), puis redéploie.

## 5. Gérer ton stock et tes produits

Va sur `https://ton-site.com/admin`, entre ton mot de passe (`ADMIN_PASSWORD`).
Tu peux : changer les prix, le stock par taille, désactiver un produit (case
"Visible sur le site"), ou en ajouter un nouveau.

## 6. Nom de domaine (optionnel pour démarrer)

Quand tu veux un vrai nom (ex: ethnostudios.be) : achète-le chez un registrar
(Combell, OVH, ou directement dans Vercel/Render) et suis leurs instructions pour
le connecter — généralement juste modifier 2 champs DNS.

## 7. Passer en mode Live (vrais paiements)

Quand tu as testé et que tout fonctionne : dans Stripe, bascule l'interrupteur
"Mode Test" → "Mode Live" en haut à droite, récupère ta clé secrète **Live**
(`sk_live_...`), remplace-la dans tes variables d'environnement, et recrée le
webhook en mode Live (étape 4) avec l'URL identique.

## Les photos

J'ai mis des placeholders (motifs en diagonale avec le nom de la catégorie).
Dès que tu as tes vraies photos, mets-les dans `public/products/` et remplace
le bloc `placeholder-art` dans `pages/index.js` et `pages/product/[slug].js`
par une balise `<img src="/products/ton-fichier.jpg" />` — je peux le faire
avec toi dès que tu m'envoies les photos.
