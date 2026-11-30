# Payments

This install does not charge. The billing screen (`/billing`) is a static layout: a plan, a fictional card, and a short invoice list. It does not call Stripe, Asaas, or Mercado Pago.

Payment providers are part of Navela Admin Pro, which is not in this repository. Do not add API keys to this project for that purpose. `.env.example` lists only the session secret, the tier, and the plain-HTTP cookie flag.
