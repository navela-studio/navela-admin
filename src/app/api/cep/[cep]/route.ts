import { isCompleteCep, onlyDigits } from "@/lib/br/documents";

type ViaCepResponse = {
  erro?: boolean;
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ cep: string }> },
) {
  const { cep } = await context.params;
  const digits = onlyDigits(cep);
  if (!isCompleteCep(digits)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`, {
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(4_000),
    });
    if (!response.ok) {
      return Response.json({ error: "unavailable" }, { status: 502 });
    }
    const body = (await response.json()) as ViaCepResponse;
    if (body.erro) {
      return Response.json({ error: "not_found" }, { status: 404 });
    }
    return Response.json({
      street: body.logradouro ?? "",
      neighborhood: body.bairro ?? "",
      city: body.localidade ?? "",
      state: body.uf ?? "",
    });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
