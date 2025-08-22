import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  RefreshControl,
} from "react-native";
import { useThemeApp } from "../../context/ThemeContext";
import Feather from "@expo/vector-icons/Feather";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { UserProfile } from "../../components/UserProfile";
import { ConfigOption } from "../../components/ConfigOption";
import { LogoutButton } from "../../components/LogoutButton";
import { useUserMe } from "../../hooks/useUserMe";
import { useAuthGuard } from "../../hooks/useAuthGuard";

const settings = () => {
  useAuthGuard();
  const { darkMode, toggleTheme, theme } = useThemeApp();
  const [notificacoes, setNotificacoes] = useState(false);
  const { user, loading, refetch } = useUserMe();

  useEffect(() => {
    AsyncStorage.getItem("notificacoes").then((value) => {
      setNotificacoes(value === "on");
    });
  }, []);

  const handleToggleNotificacoes = async () => {
    const novoValor = !notificacoes;
    setNotificacoes(novoValor);
    await AsyncStorage.setItem("notificacoes", novoValor ? "on" : "off");
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.cores.fundoSettings }}
      contentContainerStyle={{ flex: 1, alignItems: "center" }}
      refreshControl={
        <RefreshControl
          refreshing={loading}
          onRefresh={refetch}
          colors={[darkMode ? "#fff" : "#222", theme.cores.foco]}
          tintColor={darkMode ? "#fff" : "#222"}
          progressBackgroundColor={darkMode ? "#222" : "#fff"}
        />
      }
    >
      <UserProfile
        nome={user?.nome || ""}
        email={user?.email || ""}
        cidade={user?.cidade || ""}
        onEditar={() => router.push("/editarPerfil")}
        theme={theme}
      />
      <View style={[styles.containerOptions]}>
        <View
          style={[
            styles.containerConfigs,
            { backgroundColor: theme.cores.cartao },
          ]}
        >
          <View
            style={[
              styles.containerConfiguracoes,
              { borderColor: theme.cores.bordaDivisoria },
            ]}
          >
            <Feather name="settings" size={20} color={theme.cores.texto} />
            <Text
              style={{
                fontFamily: theme.fontes.semiNegrito,
                color: theme.cores.texto,
                fontSize: 16,
              }}
            >
              Configurações
            </Text>
          </View>
          <ConfigOption
            icon="moon"
            label="Modo Escuro"
            value={darkMode}
            onValueChange={toggleTheme}
            theme={theme}
          />
          <ConfigOption
            icon="bell"
            label="Notificações"
            value={notificacoes}
            onValueChange={handleToggleNotificacoes}
            theme={theme}
            isLast
          />
        </View>
        <LogoutButton
          onPress={async () => {
            await AsyncStorage.removeItem("@token");
            router.replace("/");
          }}
          darkMode={darkMode}
          theme={theme}
        />
      </View>
    </ScrollView>
  );
};

export default settings;

const styles = StyleSheet.create({
  containerConfigs: {
    borderRadius: 8,
    width: "100%",
    height: 150,
  },
  containerOptions: {
    width: "100%",
    padding: 20,
  },
  containerConfiguracoes: {
    flexDirection: "row",
    height: 50,
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    borderBottomWidth: 1,
  },
});
