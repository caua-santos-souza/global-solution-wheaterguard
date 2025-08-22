import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import Feather from "@expo/vector-icons/Feather";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useThemeApp } from "../context/ThemeContext";
import Voltar from "../components/voltar";
import client from "../api/index";
import { Login  } from "../types/login";

const LoginPage = () => {
  const router = useRouter();
  const { theme } = useThemeApp();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [senhaVisivel, setSenhaVisivel] = useState(false);

  const fazerLogin = async () => {
    const infoLogin: Login = { email, senha };

    try {
      const { data } = await client.post("/auth/login", infoLogin);
      await AsyncStorage.setItem("@token", data.token);
      const { data: userData } = await client.get("/usuarios/me");
      Alert.alert(`Bem Vindo Novamente ${userData.nome}!!!`);
      console.log(userData);
      router.replace("/(tabs)/alertas");
    } catch (error) {
      Alert.alert("Erro", "Erro ao realizar login, email ou senha inválidos");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.cores.fundo }]}>
      <Voltar />
      <View style={styles.containerTexto}>
        <Text
          style={[
            styles.titulo,
            { color: theme.cores.wheather, fontFamily: theme.fontes.negrito },
          ]}
        >
          Bem-vindo de volta!
          <Text
            style={[
              styles.texto,
              { color: theme.cores.foco, fontFamily: theme.fontes.negrito },
            ]}
          >
            {"\n"}Entre na sua conta WeatherGuard
          </Text>
        </Text>
      </View>

      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: theme.cores.cartao,
            borderColor: theme.cores.borda,
          },
        ]}
      >
        <Feather
          name="mail"
          size={20}
          color={theme.cores.primaria}
          style={styles.inputIcon}
        />
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.cores.cartao,
              color: theme.cores.texto,
            },
          ]}
          placeholder="Seu email"
          placeholderTextColor={theme.cores.textoCinzaClaro}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: theme.cores.cartao,
            borderColor: theme.cores.borda,
          },
        ]}
      >
        <Feather
          name="lock"
          size={20}
          color={theme.cores.primaria}
          style={styles.inputIcon}
        />
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.cores.cartao,
              color: theme.cores.texto,
            },
          ]}
          placeholder="Sua senha"
          placeholderTextColor={theme.cores.textoCinzaClaro}
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={!senhaVisivel}
        />
        <TouchableOpacity onPress={() => setSenhaVisivel(!senhaVisivel)}>
          <Feather
            name={senhaVisivel ? "eye" : "eye-off"}
            size={18}
            color="#b0b0b0"
            style={{ marginRight: 10 }}
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.botao, { backgroundColor: theme.cores.foco }]}
        onPress={fazerLogin}
        activeOpacity={0.8}
      >
        <Text
          style={{
            color: theme.cores.textoBranco,
            fontFamily: theme.fontes.negrito,
            fontSize: 16,
          }}
        >
          Entrar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/cadastro")}>
        <Text
          style={{
            color: theme.cores.textoSecundario,
            marginTop: 28,
            fontFamily: theme.fontes.regular,
            textAlign: "center",
          }}
        >
          Não tem uma conta?{" "}
          <Text
            style={{ textDecorationLine: "underline", color: theme.cores.foco }}
          >
            Cadastre-se
          </Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 32,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  voltar: {
    position: "absolute",
    top: 48,
    left: 24,
    padding: 8,
    zIndex: 2,
    borderRadius: 50,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  titulo: {
    fontSize: 28,
    marginBottom: 32,
    alignSelf: "center",
    textAlign: "center",
    flexDirection: "column",
  },
  texto: {
    fontSize: 14,
    textAlign: "center",
    alignSelf: "center",
  },
  containerTexto: {},
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 30,
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 8,
    minHeight: 52,
  },
  input: {
    flex: 1,
    paddingVertical: 5,
    fontSize: 16,
    paddingLeft: 0,
  },
  inputIcon: {
    marginRight: 8,
    paddingLeft: 16,
  },
  botao: {
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
  },
});

export default LoginPage;
