export function mapearPerigo(tipo: string): "baixo" | "medio" | "alto" {
  const tipoLower = tipo.toLowerCase();
  if (
    tipoLower.includes("extrema") ||
    tipoLower.includes("severo") ||
    tipoLower.includes("congelamento") ||
    tipoLower.includes("onda de calor")
  ) return "alto";
  if (
    tipoLower.includes("intensa") ||
    tipoLower.includes("vendaval") ||
    tipoLower.includes("frio intenso") ||
    tipoLower.includes("calor intenso")
  ) return "medio";
  if (
    tipoLower.includes("moderada") ||
    tipoLower.includes("forte") ||
    tipoLower.includes("frio moderado") ||
    tipoLower.includes("calor moderado")
  ) return "baixo";
  return "baixo";
}

export function mapearTipoCard(tipo: string): "chuva" | "vento" | "calor" | "frio" {
  const tipoLower = tipo.toLowerCase();
  if (tipoLower.includes("chuva") || tipoLower.includes("tempestade") || tipoLower.includes("granizo")) return "chuva";
  if (tipoLower.includes("vento") || tipoLower.includes("vendaval")) return "vento";
  if (tipoLower.includes("calor")) return "calor";
  if (tipoLower.includes("frio") || tipoLower.includes("congelamento")) return "frio";
  return "chuva";
}