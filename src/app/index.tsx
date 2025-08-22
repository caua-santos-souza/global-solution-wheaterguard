import { Text, View, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useThemeApp } from "../context/ThemeContext";
import { useRouter } from "expo-router";
import Feather from "@expo/vector-icons/Feather";
import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const { theme } = useThemeApp();
  const router = useRouter();
  useEffect(() => {
    const verificarLogin = async () => {
      const token = await AsyncStorage.getItem("@token");
      if (token) {
        router.replace("/(tabs)/alertas");
      }
    };

    verificarLogin();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.cores.fundo }]}>
      <View style={styles.nuvem}>
        <Feather name="cloud" size={70} color={theme.cores.overlay} />
      </View>
      <View style={styles.containerLogo}>
        <Image
          source={
            theme.nome === "escuro"
              ? require("../../assets/logoBranca.png")
              : require("../../assets/logo.png")
          }
          style={styles.logo}
        />
        <View style={styles.containerDestaque}>
          <View style={styles.containerTextoDestaque}>
            <Text
              style={{
                color: theme.cores.wheather,
                fontFamily: theme.fontes.semiNegrito,
                fontSize: 34,
              }}
            >
              Weather
            </Text>
            <Text
              style={{
                color: theme.cores.foco,
                fontFamily: theme.fontes.semiNegrito,
                fontSize: 34,
              }}
            >
              Guard
            </Text>
          </View>
          <View
            style={[
              styles.linhaDestaque,
              { backgroundColor: theme.cores.foco },
            ]}
          />
        </View>
      </View>
      <Text
        style={[
          {
            color: theme.cores.textoSecundario,
            fontFamily: theme.fontes.medio,
            fontSize: 16,
          },
          styles.textoDestaque,
        ]}
      >
        Monitoramento e alertas climáticos {"\n"}
        <Text style={{ color: theme.cores.foco }}>personalizados</Text>
      </Text>
      <View style={{ marginTop: 0 }}>
        <TouchableOpacity
          style={[
            styles.botao,
            {
              backgroundColor: theme.cores.foco,
              borderColor: theme.cores.foco,
              borderWidth: 5,
            },
          ]}
          onPress={() => router.push("/cadastro")}
          activeOpacity={0.8}
        >
          <Text
            style={{
              color: theme.cores.textoBranco,
              fontFamily: theme.fontes.negrito,
              fontSize: 16,
            }}
          >
            Criar conta
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.botao,
            {
              backgroundColor: theme.cores.fundo,
              borderColor: theme.cores.foco,
              borderWidth: 5,
            },
          ]}
          onPress={() => router.push("/login")}
          activeOpacity={0.8}
        >
          <Text
            style={{
              color: theme.cores.primaria,
              fontFamily: theme.fontes.negrito,
              fontSize: 16,
            }}
          >
            Entrar
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.sol}>
        <Feather name="sun" size={70} color={theme.cores.overlay} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  containerLogo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  logo: {
    width: 75,
    height: 75,
  },
  linhaDestaque: {
    width: 80,
    height: 5,
    borderRadius: 100,
    marginRight: 170,
  },
  textoDestaque: {
    textAlign: "center",
    marginTop: 20,
  },
  botao: {
    marginTop: 24,
    paddingVertical: 16,
    paddingHorizontal: 110,
    borderRadius: 30,
    alignItems: "center",
  },
  sol: {
    paddingLeft: 20,
    alignSelf: "flex-start",
    position: "absolute",
    marginTop: 500,
  },
  nuvem: {
    paddingRight: 20,
    alignSelf: "flex-end",
    marginBottom: 520,
    position: "absolute",
  },
  containerDestaque: {
    flexDirection: "column",
    alignItems: "center",
  },
  containerTextoDestaque: {
    flexDirection: "row",
    marginBottom: -10,
  },
});
