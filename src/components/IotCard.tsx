import { View, Text, StyleSheet } from "react-native";
import { ReactNode } from "react";

type InfoCardProps = {
  icon: ReactNode;
  titulo: string;
  valor: string;
  status: ReactNode;
  children?: ReactNode;
  theme: any;
};

const IotCard = ({
  icon,
  titulo,
  valor,
  status,
  children,
  theme,
}: InfoCardProps) => {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.cores.cartao,
          borderColor: theme.cores.borda,
        },
      ]}
    >
      <View style={styles.containerTexto}>
        {icon}
        <Text
          style={{
            color: theme.cores.texto,
            fontFamily: theme.fontes.negrito,
            fontSize: 18,
          }}
        >
          {titulo}
        </Text>
      </View>
      <View style={{ marginTop: 10 }}>
        <Text
          style={{
            color: theme.cores.verde,
            fontFamily: theme.fontes.negrito,
            fontSize: 45,
          }}
        >
          {valor}
        </Text>
        <Text
          style={{
            color: theme.cores.textoCinza,
            fontFamily: theme.fontes.regular,
            fontSize: 14,
          }}
        >
          Temperatura ambiente
        </Text>
      </View>
      <View style={styles.status}>{status}</View>
      {children}
    </View>
  );
};

export default IotCard;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    marginTop: 20,
    position: "relative",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  containerTexto: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 10,
  },
  status: {
    position: "absolute",
    right: 30,
    top: 130
  },
});
