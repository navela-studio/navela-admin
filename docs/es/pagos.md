# Pagos

Esta instalación no cobra. La pantalla de cobro (`/billing`) es un diseño estático: plan, tarjeta ficticia y una lista corta de facturas. No llama a Stripe, Asaas ni Mercado Pago.

Los proveedores de pago forman parte de Navela Admin Pro, que no está en este repositorio. No añadas claves de API aquí para eso. `.env.example` solo lista el secreto de sesión, el nivel y la bandera de cookie en HTTP simple.
