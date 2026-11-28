import { cnpjFromBase, cpfFromBase } from "@/lib/br/documents";

export type CustomerStatus = "active" | "invited" | "suspended";
export type CustomerType = "pf" | "pj";

export type Customer = {
  id: string;
  name: string;
  email: string;
  type: CustomerType;
  document: string;
  city: string;
  state: string;
  status: CustomerStatus;
  createdAt: string;
};

export const customers: Customer[] = [
  {
    id: "cus_01",
    name: "Oficina Leme",
    email: "financeiro@oficinaleme.example",
    type: "pj",
    document: cnpjFromBase("458201730001"),
    city: "São Paulo",
    state: "SP",
    status: "active",
    createdAt: "2026-03-02T12:00:00.000Z",
  },
  {
    id: "cus_02",
    name: "Helena Dias",
    email: "helena.dias@example.com",
    type: "pf",
    document: cpfFromBase("390533447"),
    city: "Recife",
    state: "PE",
    status: "invited",
    createdAt: "2026-11-18T12:00:00.000Z",
  },
  {
    id: "cus_03",
    name: "Ateliê Serra",
    email: "oi@atelieserra.example",
    type: "pj",
    document: cnpjFromBase("203344550001"),
    city: "Belo Horizonte",
    state: "MG",
    status: "active",
    createdAt: "2026-01-14T12:00:00.000Z",
  },
  {
    id: "cus_04",
    name: "Miguel Prado",
    email: "miguel.prado@example.com",
    type: "pf",
    document: cpfFromBase("153509460"),
    city: "Curitiba",
    state: "PR",
    status: "active",
    createdAt: "2025-11-09T12:00:00.000Z",
  },
  {
    id: "cus_05",
    name: "Casa Norte",
    email: "contato@casanorte.example",
    type: "pj",
    document: cnpjFromBase("617788990001"),
    city: "Fortaleza",
    state: "CE",
    status: "suspended",
    createdAt: "2025-07-22T12:00:00.000Z",
  },
  {
    id: "cus_06",
    name: "Lívia Campos",
    email: "livia.campos@example.com",
    type: "pf",
    document: cpfFromBase("862883667"),
    city: "Salvador",
    state: "BA",
    status: "active",
    createdAt: "2026-06-01T12:00:00.000Z",
  },
  {
    id: "cus_07",
    name: "Estúdio Barra",
    email: "ola@estudiobarra.example",
    type: "pj",
    document: cnpjFromBase("334455660001"),
    city: "Rio de Janeiro",
    state: "RJ",
    status: "active",
    createdAt: "2026-02-11T12:00:00.000Z",
  },
  {
    id: "cus_08",
    name: "Rafael Nunes",
    email: "rafael.nunes@example.com",
    type: "pf",
    document: cpfFromBase("529982247"),
    city: "Florianópolis",
    state: "SC",
    status: "invited",
    createdAt: "2026-10-30T12:00:00.000Z",
  },
  {
    id: "cus_09",
    name: "Padaria do Cais",
    email: "pedidos@padariadocais.example",
    type: "pj",
    document: cnpjFromBase("102938470001"),
    city: "Porto Alegre",
    state: "RS",
    status: "active",
    createdAt: "2025-09-19T12:00:00.000Z",
  },
  {
    id: "cus_10",
    name: "Beatriz Klein",
    email: "beatriz.klein@example.com",
    type: "pf",
    document: cpfFromBase("111444777"),
    city: "Campinas",
    state: "SP",
    status: "suspended",
    createdAt: "2026-04-08T12:00:00.000Z",
  },
];
