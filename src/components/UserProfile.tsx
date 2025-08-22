import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { ThemeType } from "../types/theme";

type UserProfileProps = {
    nome: string;
    email: string;
    cidade: string;
    onEditar: () => void;
    theme: ThemeType;
};

export function UserProfile({ nome, email, cidade, onEditar, theme, }: UserProfileProps) {
  return (
    <View
      style={[styles.containerPerfil, { backgroundColor: theme.cores.cartao }]}
    >
      <View style={[styles.icone, { backgroundColor: theme.cores.foco }]}>
        <Feather name="user" size={30} color="white" />
      </View>
      <View style={styles.containerTexto}>
        <Text
          style={{
            fontFamily: theme.fontes.negrito,
            color: theme.cores.texto,
            fontSize: 14,
          }}
        >
          {nome}
        </Text>
        <Text
          style={{
            fontFamily: theme.fontes.regular,
            color: theme.cores.textoCinza,
            fontSize: 12,
            maxWidth: 165,
          }}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {email}
        </Text>
        <View style={styles.containerCidade}>
          <Feather name="map-pin" size={12} color={theme.cores.textoCinza} />
          <Text
            style={{
              color: theme.cores.textoCinza,
              fontFamily: theme.fontes.regular,
              fontSize: 12,
              maxWidth: 165,
            }}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {cidade}
          </Text>
        </View>
      </View>
      <TouchableOpacity
        onPress={onEditar}
        style={[
          styles.botaoEditar,
          { backgroundColor: theme.cores.hoverFundo },
        ]}
      >
        <Text
          style={{ color: theme.cores.texto, fontFamily: theme.fontes.medio }}
        >
          Editar Perfil
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
containerPerfil: {
    height: 140,
    width: "100%",
    flexDirection: "row",
    paddingHorizontal: 20,
},
icone: {
    width: 65,
    height: 65,
    borderRadius: 100,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
},
containerCidade: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 3,
    marginTop: 5,
},
containerTexto: {
    justifyContent: "center",
    alignItems: "flex-start",
    marginLeft: 15,
},
botaoEditar: {
    height: 32,
    width: 100,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginLeft: "auto",
},
});
