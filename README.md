# IBTIDENT — Pack Souscription (HTML + Stripe)

Ce repo contient :
- Un site statique dans `/public` (index + souscription + merci + CGV + contrat)
- Un backend Express `server.js` pour créer une session Stripe Checkout en abonnement

## Installation
```bash
npm install
cp .env.example .env
npm run start
```

Ouvre :
- http://localhost:3000/
- http://localhost:3000/souscription.html

## À configurer
Dans `.env` :
- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_ESSENTIEL`, `STRIPE_PRICE_CONFORT`, `STRIPE_PRICE_VIP`
- `BASE_URL` (ton domaine public)

## Déploiement
- GitHub + Render/Railway/VPS pour le backend (car Stripe secret key)
- Ou IONOS/VPS unique (Node) qui sert aussi les fichiers statiques

> Si tu as déjà ton projet IBTIDENT Fusion V3 : copie seulement les fichiers `public/souscription.html` et `public/merci.html`
> et ajoute l'endpoint `/api/stripe/checkout-subscription` dans ton backend existant.
