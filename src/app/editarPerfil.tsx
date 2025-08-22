import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { useThemeApp } from "../context/ThemeContext";
import { ConfirmarExclusaoModal } from "../components/ConfirmarExclusaoModal";
import { router } from "expo-router";
import { useAuthGuard } from "../hooks/useAuthGuard";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getUserMe, updateUser, deleteUser } from "../services/userService";
import { useLocalizacao } from "../hooks/useLocalzacao"


const EditarPerfil = () => {
  useAuthGuard();
  const { theme } = useThemeApp();

  const [id, setId] = useState<string | null>(null);
const [nome, setNome] = useState("");
const [email, setEmail] = useState("");
const [senha, setSenha] = useState("");
const [senhaAtual, setSenhaAtual] = useState("");
const [senhaVisivel, setSenhaVisivel] = useState(false);
const [modalVisivel, setModalVisivel] = useState(false);
const { cidade, setCidade, buscando, buscarLocalizacao } = useLocalizacao();

  useEffect(() => {
  const fetchUser = async () => {
    try {
      const user = await getUserMe();
      setId(user.id);
      setNome(user.nome);
      setEmail(user.email);
      setCidade(user.cidade); 
      await AsyncStorage.setItem("@user", JSON.stringify(user));
    } catch (error) {}
  };
  fetchUser();
}, []);

  const handleSalvar = async () => {
    if (!id) return;
    if (!senhaAtual) {
      Alert.alert("Erro", "Informe sua senha atual para salvar as alterações.");
      return;
    }
    try {
      const body: any = {
        nome,
        email,
        cidade,
        senha: senha ? senha : senhaAtual, 
      };
      await updateUser(id, body);
      Alert.alert("Sucesso", "Dados atualizados com sucesso!");
      router.push("/settings");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível atualizar os dados.");
    }
  };

  const handleExcluirConta = () => {
    setModalVisivel(true);
  };

  const confirmarExclusao = async () => {
    setModalVisivel(false);
    if (!id) return;
    try {
      await deleteUser(id);
      await AsyncStorage.removeItem("@token");
      await AsyncStorage.removeItem("@user");
      Alert.alert("Conta excluída com sucesso!");
      router.replace("/");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível excluir a conta.");
    }
  };

  const cancelarExclusao = () => {
    setModalVisivel(false);
  };

  const handleCancelar = () => {
    router.back();
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.cores.fundoAlternativo },
      ]}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.titulo,
            {
              color: theme.cores.texto,
              fontFamily: theme.fontes.negrito,
            },
          ]}
        >
          Editar Dados
        </Text>
        <View style={{ width: 24 }} />
      </View>
      <Text
        style={[
          styles.label,
          {
            color: theme.cores.textoSecundario,
            fontFamily: theme.fontes.semiNegrito,
          },
        ]}
      >
        Nome
      </Text>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.cores.cartao,
            borderColor: theme.cores.bordaInput,
          },
        ]}
      >
        <Feather name="user" size={18} color="#b0b0b0" style={styles.icon} />
        <TextInput
          style={[
            styles.input,
            { fontFamily: theme.fontes.regular, color: theme.cores.texto },
          ]}
          value={nome}
          onChangeText={setNome}
          placeholder="Nome"
          placeholderTextColor="#b0b0b0"
        />
      </View>
      <Text
        style={[
          styles.label,
          {
            color: theme.cores.textoSecundario,
            fontFamily: theme.fontes.semiNegrito,
          },
        ]}
      >
        Email
      </Text>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.cores.cartao,
            borderColor: theme.cores.bordaInput,
          },
        ]}
      >
        <Feather name="mail" size={18} color="#b0b0b0" style={styles.icon} />
        <TextInput
          style={[
            styles.input,
            { fontFamily: theme.fontes.regular, color: theme.cores.texto },
          ]}
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor="#ffffff"
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>
      <Text
  style={[
    styles.label,
    {
      color: theme.cores.textoSecundario,
      fontFamily: theme.fontes.semiNegrito,
    },
  ]}
>
  Cidade
</Text>
<View
  style={[
    styles.inputContainer,
    {
      backgroundColor: theme.cores.cartao,
      borderColor: theme.cores.bordaInput,
    },
  ]}
>
  <Feather name="map-pin" size={18} color="#b0b0b0" style={styles.icon} />
  <TextInput
    style={[
      styles.input,
      { fontFamily: theme.fontes.regular, color: theme.cores.texto },
    ]}
    value={cidade}
    onChangeText={setCidade}
    placeholder="Cidade"
    placeholderTextColor="#b0b0b0"
  />
  <TouchableOpacity onPress={buscarLocalizacao} disabled={buscando}>
    <Feather
    name={buscando ? "loader" : "refresh-cw"}
    size={20}
    color="#b0b0b0"
    style={{ marginTop: 12 }}
    onPress={buscarLocalizacao}
    />
  </TouchableOpacity>
</View>
      <Text
        style={[
          styles.label,
          {
            color: theme.cores.textoSecundario,
            fontFamily: theme.fontes.semiNegrito,
          },
        ]}
      >
        Senha Atual (obrigatória)
      </Text>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.cores.cartao,
            borderColor: theme.cores.bordaInput,
          },
        ]}
      >
        <Feather name="lock" size={18} color="#b0b0b0" style={styles.icon} />
        <TextInput
          style={[
            styles.input,
            { fontFamily: theme.fontes.regular, color: theme.cores.texto },
          ]}
          value={senhaAtual}
          onChangeText={setSenhaAtual}
          placeholder="Digite sua senha atual"
          placeholderTextColor="#b0b0b0"
          secureTextEntry={!senhaVisivel}
        />
        <TouchableOpacity onPress={() => setSenhaVisivel(!senhaVisivel)}>
          <Feather
            name={senhaVisivel ? "eye" : "eye-off"}
            size={18}
            color="#b0b0b0"
          />
        </TouchableOpacity>
      </View>
      <Text
        style={[
          styles.label,
          {
            color: theme.cores.textoSecundario,
            fontFamily: theme.fontes.semiNegrito,
          },
        ]}
      >
        Nova Senha (opcional)
      </Text>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.cores.cartao,
            borderColor: theme.cores.bordaInput,
          },
        ]}
      >
        <Feather name="lock" size={18} color="#b0b0b0" style={styles.icon} />
        <TextInput
          style={[
            styles.input,
            { fontFamily: theme.fontes.regular, color: theme.cores.texto },
          ]}
          value={senha}
          onChangeText={setSenha}
          placeholder="Deixe em branco para manter"
          placeholderTextColor="#b0b0b0"
          secureTextEntry={!senhaVisivel}
        />
        <TouchableOpacity onPress={() => setSenhaVisivel(!senhaVisivel)}>
          <Feather
            name={senhaVisivel ? "eye" : "eye-off"}
            size={18}
            color="#b0b0b0"
          />
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={[
          styles.botao,
          { backgroundColor: theme.cores.foco, flexDirection: "row" },
        ]}
        onPress={handleSalvar}
      >
        <Feather
          name="save"
          size={18}
          color="#fff"
          style={{ marginRight: 8 }}
        />
        <Text
          style={[styles.textoBotao, { fontFamily: theme.fontes.semiNegrito }]}
        >
          Salvar Alterações
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.botao, { backgroundColor: "#ffffff" }]}
        onPress={handleCancelar}
      >
        <Text
          style={[
            styles.textoBotao,
            { color: "#222", fontFamily: theme.fontes.semiNegrito },
          ]}
        >
          Cancelar
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.botao,
          { backgroundColor: theme.cores.vermelho, flexDirection: "row" },
        ]}
        onPress={handleExcluirConta}
      >
        <Feather
          name="trash-2"
          size={18}
          color="#fff"
          style={{ marginRight: 8 }}
        />
        <Text
          style={[styles.textoBotao, { fontFamily: theme.fontes.semiNegrito }]}
        >
          Excluir Conta
        </Text>
      </TouchableOpacity>

      <ConfirmarExclusaoModal
        visivel={modalVisivel}
        onConfirmar={confirmarExclusao}
        onCancelar={cancelarExclusao}
      />
    </SafeAreaView>
  );
};

export default EditarPerfil;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
  },
  header: {
    flexDirection: "column",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 25,
    justifyContent: "space-between",
  },
  titulo: {
    fontSize: 20,
  },
  label: {
    marginTop: 8,
    marginBottom: 4,
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
    paddingHorizontal: 12,
    height: 48,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  botao: {
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
  },
});
