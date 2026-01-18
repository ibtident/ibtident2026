import 'dotenv/config';
import express from 'express';
import Stripe from 'stripe';

const app = express();
app.use(express.json());

// ✅ Static site
app.use(express.static('public'));

// ✅ Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-06-20' });

app.post('/api/stripe/checkout-subscription', async (req, res) => {
  try {
    const { plan, nom, prenom, email, telephone, adresse, nb_protheses } = req.body || {};

    const PRICE = {
      ESSENTIEL: process.env.STRIPE_PRICE_ESSENTIEL,
      CONFORT: process.env.STRIPE_PRICE_CONFORT,
      VIP: process.env.STRIPE_PRICE_VIP,
    };

    const priceId = PRICE[plan];
    if (!priceId) return res.status(400).json({ error: 'Plan invalide' });

    if (!process.env.BASE_URL) return res.status(500).json({ error: 'BASE_URL manquant (.env)' });
    if (!process.env.STRIPE_SECRET_KEY) return res.status(500).json({ error: 'STRIPE_SECRET_KEY manquant (.env)' });

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      customer_email: email,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.BASE_URL}/merci.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL}/souscription.html?cancel=1`,
      metadata: {
        plan: String(plan || ''),
        nom: String(nom || ''),
        prenom: String(prenom || ''),
        telephone: String(telephone || ''),
        adresse: String(adresse || ''),
        nb_protheses: String(nb_protheses || ''),
      }
    });

    res.json({ url: session.url });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Erreur Stripe' });
  }
});

// Healthcheck
app.get('/api/health', (_req, res) => res.json({ ok: true }));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`IBTIDENT pack running on http://localhost:${port}`));
