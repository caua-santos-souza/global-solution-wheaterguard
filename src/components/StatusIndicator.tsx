import { Text, View } from "react-native";

type StatusIndicadorProps = {
  valor: number;
  tipo: "temperatura" | "umidade";
  theme: any;
};

function getStatusTemperatura(temp: number, theme: any) {
  if (temp < 10) return { label: "Baixa", color: "#FFD700" };
  if (temp <= 30) return { label: "Ideal", color: theme.cores.verde };
  if (temp <= 35) return { label: "Atenção", color: "#FF8C00" };
  return { label: "Crítico", color: theme.cores.vermelho };
}

function getStatusUmidade(umid: number, theme: any) {
  if (umid < 30) return { label: "Baixa", color: "#FFD700" };
  if (umid <= 70) return { label: "Ideal", color: theme.cores.verde };
  if (umid <= 80) return { label: "Atenção", color: "#FF8C00" };
  return { label: "Crítico", color: theme.cores.vermelho };
}

export function StatusIndicador({ valor, tipo, theme }: StatusIndicadorProps) {
  const status =
    tipo === "temperatura"
      ? getStatusTemperatura(valor, theme)
      : getStatusUmidade(valor, theme);

  return (
    <View style={{ alignItems: "flex-end" }}>
      <Text
        style={{
          color: theme.cores.texto,
          fontFamily: theme.fontes.semiNegrito,
          fontSize: 14,
        }}
      >
        Status:
    </Text>
        <Text
        style={{
            color: status.color,
            fontFamily: theme.fontes.semiNegrito,
            fontSize: 14,
        }}
        >
        {status.label}
        </Text>
    </View>
    );
}
