# Pagamentos

Esta instalação não cobra. A tela de cobrança (`/billing`) é um layout estático: plano, cartão fictício e uma lista curta de faturas. Ela não chama Stripe, Asaas nem Mercado Pago.

Os provedores de pagamento fazem parte do Navela Admin Pro, que não está neste repositório. Não acrescente chaves de API aqui para isso. O `.env.example` lista só o segredo da sessão, a faixa e a flag de cookie em HTTP puro.
