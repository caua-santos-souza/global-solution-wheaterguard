import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import { useRouter } from "expo-router";
import Feather from "@expo/vector-icons/Feather";
import * as Location from "expo-location";
import { useState } from "react";
import { useThemeApp } from "../context/ThemeContext";
import Voltar from "../components/voltar";
import { User } from "../types/user";
import client from "../api/index";

const Cadastro = () => {
  const { theme } = useThemeApp();
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [cidade, setCidade] = useState("");
  const [buscando, setBuscando] = useState(false);
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [erroEmail, setErroEmail] = useState("");

  const fazerCadastro = async () => {

    if (!nome || !email || !senha || !cidade) {
      Alert.alert("Campos obrigatórios", "Preencha todos os campos.");
      return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValido) {
      setErroEmail("Digite um email válido.");
      return;
    }

    if (senha.length < 6) {
      Alert.alert("Senha fraca", "A senha deve ter no mínimo 6 caracteres.");
      return;
    }

    const infoCadastro: User = { nome, email, senha, cidade };

    try {
      await client.post("/usuarios", infoCadastro);
      Alert.alert("Conta Criada!", "Você será redirecionado para o login.");
      router.push("/login");
    } catch (error: any) {
      if (error?.response?.status === 409) {
        setErroEmail("Este e-mail já está em uso.");
      } else {
        Alert.alert("Erro", "Erro ao criar usuário.");
      }
    }
  };

  async function buscarLocalizacao() {
    setBuscando(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      alert("Permissão de localização negada.");
      setBuscando(false);
      return;
    }

    let localizacao = await Location.getCurrentPositionAsync({});
    let [reverseGeocode] = await Location.reverseGeocodeAsync(
      localizacao.coords
    );
    if (reverseGeocode) {
      const cidadeObtida =
        reverseGeocode.city ||
        reverseGeocode.subregion ||
        reverseGeocode.region ||
        reverseGeocode.district;
      if (cidadeObtida) {
        setCidade(cidadeObtida);
      }
    } else {
      setCidade("Cidade não encontrada");
    }
    setBuscando(false);
  }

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
          Criar Conta
        </Text>
        <Text
          style={[
            styles.texto,
            { color: theme.cores.foco, fontFamily: theme.fontes.negrito },
          ]}
        >
          Junte-se ao WeatherGuard!
        </Text>
      </View>
      <Text
        style={{ fontFamily: theme.fontes.negrito, color: theme.cores.texto }}
      >
        Nome
      </Text>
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
          name="user"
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
          placeholder="Seu Nome Completo"
          placeholderTextColor={theme.cores.textoCinzaClaro}
          value={nome}
          onChangeText={setNome}
        />
      </View>

      <Text
        style={{ fontFamily: theme.fontes.negrito, color: theme.cores.texto }}
      >
        Email
      </Text>
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: theme.cores.cartao,
            borderColor: erroEmail ? theme.cores.vermelho : theme.cores.borda,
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
          placeholder="seu@melhoremail.com"
          placeholderTextColor={theme.cores.textoCinzaClaro}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          />
        {erroEmail ? (
          <Text style={{ color: "red", marginTop: 4 }}>{erroEmail}</Text>
        ) : null}
      </View>

      <Text
        style={{ fontFamily: theme.fontes.negrito, color: theme.cores.texto }}
      >
        Senha
      </Text>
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
          placeholder="Crie uma senha segura"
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

      <Text
        style={{ fontFamily: theme.fontes.negrito, color: theme.cores.texto }}
      >
        Localização
      </Text>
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
          name="map-pin"
          size={20}
          color={theme.cores.primaria}
          style={styles.inputIcon}
        />
        <TextInput
          style={[
            styles.input,
            { backgroundColor: theme.cores.cartao, color: theme.cores.texto },
          ]}
          placeholder="Sua cidade"
          placeholderTextColor={theme.cores.textoCinzaClaro}
          value={cidade}
          editable={false}
        />
        <Feather
          name={buscando ? "loader" : "refresh-cw"}
          size={20}
          color={theme.cores.primaria}
          style={{ marginRight: 8 }}
          onPress={buscarLocalizacao}
        />
      </View>
      <TouchableOpacity
        style={[styles.botao, { backgroundColor: theme.cores.foco }]}
        onPress={fazerCadastro}
        activeOpacity={0.8}
      >
        <Text
          style={{
            color: theme.cores.textoBranco,
            fontFamily: theme.fontes.negrito,
            fontSize: 16,
          }}
        >
          Criar Conta
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Cadastro;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 32,
    justifyContent: "center",
  },
  containerTexto: {
    alignItems: "center",
    marginTop: 32,
  },
  titulo: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 12,
  },
  texto: {
    fontSize: 16,
    textAlign: "center",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 16,
    paddingHorizontal: 8,
    minHeight: 52,
  },

  input: {
    flex: 1,
    paddingVertical: 4,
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
