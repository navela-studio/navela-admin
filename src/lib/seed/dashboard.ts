export const revenueCents = [
  2840000, 3010000, 2980000, 3320000, 3510000, 3480000, 3900000, 4120000, 4010000,
  4380000, 4620000, 4832000,
];

export const kpis = {
  mrrCents: 4832000,
  mrrDelta: 0.084,
  customers: 128,
  newCustomers: 12,
  pendingPix: 14,
  churn: 0.021,
};

export const activity = [
  {
    id: "act_1",
    kind: "pixPaid",
    name: "Oficina Leme",
    amountCents: 189000,
    at: "2026-11-28T14:10:00.000Z",
  },
  {
    id: "act_2",
    kind: "invited",
    name: "Helena Dias",
    at: "2026-11-28T12:40:00.000Z",
  },
  {
    id: "act_3",
    kind: "boletoExpired",
    name: "Ateliê Serra",
    amountCents: 64000,
    at: "2026-11-27T18:00:00.000Z",
  },
  {
    id: "act_4",
    kind: "customerAdded",
    name: "Estúdio Barra",
    at: "2026-11-26T11:05:00.000Z",
  },
] as const;
