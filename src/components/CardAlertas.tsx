import { View, Text, StyleSheet } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { ThemeType } from "../types/theme";
import { Alerta } from "../types/alertas";

type CardAlertaProps = {
  alerta: Alerta;
  tipo: "chuva" | "vento" | "calor" | "frio";
  perigo: "baixo" | "medio" | "alto";
  theme: ThemeType;
};

const corPerigo = {
  baixo: "#22C55E",
  medio: "#FFD600",
  alto: "#EF4444",
};

const textoPerigo = {
  baixo: "BAIXO",
  medio: "MODERADO",
  alto: "ALTO RISCO",
};

export function CardAlerta({ alerta, tipo, perigo, theme }: CardAlertaProps) {
  return (
    <View style={[
      styles.card,
      { backgroundColor: theme.cores.cartao, borderColor: theme.cores.borda }
    ]}>
      <View style={styles.row}>
        <View style={styles.iconBox}>
          <Feather
            name={
              tipo === "chuva" ? "cloud-rain" :
              tipo === "vento" ? "wind" :
              tipo === "calor" ? "sun" :
              tipo === "frio" ? "cloud-snow" :
              "alert-triangle"
            }
            size={32}
            color="#5B8DB8"
          />
        </View>
        <Text style={[styles.titulo, { color: theme.cores.texto }]}>
          {alerta.tipo}
        </Text>
        <View style={[styles.perigo, { backgroundColor: corPerigo[perigo] + "22" }]}>
          <Text style={{
            color: corPerigo[perigo],
            fontWeight: "bold",
            fontSize: 13,
          }}>
            {textoPerigo[perigo]}
          </Text>
        </View>
      </View>
      <Text style={[styles.descricao, { color: theme.cores.textoCinza }]}>
        {alerta.descricao}
      </Text>
      <View style={styles.footer}>
        <View style={styles.footerItem}>
          <Feather name="map-pin" size={14} color={theme.cores.textoCinza} />
          <Text style={[styles.footerText, { color: theme.cores.textoCinza, fontFamily: theme.fontes.semiNegrito }]}>
            {alerta.cidade}
          </Text>
        </View>
        <View style={styles.footerItem}>
          <Feather name="clock" size={14} color={theme.cores.textoCinza} />
          <Text style={[styles.footerText, { color: theme.cores.textoCinza }]}>
            {new Date(alerta.data).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#b3d0e6",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    flex: 1,
  },
  perigo: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  descricao: {
    marginTop: 8,
    fontSize: 15,
    marginBottom: 10,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  footerItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  footerText: {
    fontSize: 13,
    marginLeft: 3,
  },
});