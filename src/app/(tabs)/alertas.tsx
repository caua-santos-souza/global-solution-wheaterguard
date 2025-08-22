import React, { useEffect, useState, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from "react-native";
import { useThemeApp } from "../../context/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";
import { CardAlerta } from "../../components/CardAlertas";
import { useAuthGuard } from "../../hooks/useAuthGuard";
import { Alerta } from "../../types/alertas";
import { mapearPerigo, mapearTipoCard } from "../../utils/mapearPerigo";
import * as Location from "expo-location";
import {
  analisarClima,
  getAlertasUsuario,
} from "../../services/alertasService";
import { useUserMe } from "../../hooks/useUserMe";

const AlertasScreen = () => {
  useAuthGuard();
  const { darkMode, theme } = useThemeApp();
  const [alertasData, setAlertasData] = useState<Alerta[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { user, loading: loadingUser, refetch } = useUserMe();

  const buscarAlertas = useCallback(async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permissão negada",
          "Permita o acesso à localização para ver alertas."
        );
        setLoading(false);
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      const lat = location.coords.latitude;
      const lon = location.coords.longitude;

      await analisarClima(lat, lon);
      const data = await getAlertasUsuario();

      setAlertasData(data);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível buscar os alertas.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    buscarAlertas();
  }, [buscarAlertas]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    buscarAlertas();
    refetch();
  }, [buscarAlertas, refetch]);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.cores.fundoAlternativo },
      ]}
    >
      <LinearGradient
        colors={["#b3d0e6", theme.cores.foco, "#6ea8ce"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.containerDestaque}
      >
        <View style={styles.containerCimaDestaque}>
          <View style={styles.containerTextoDestaque}>
            <Text
              style={{
                color: "white",
                fontFamily: theme.fontes.negrito,
                fontSize: 24,
              }}
            >
              Alertas Climáticos
            </Text>
            <Text
              style={{
                color: "white",
                fontFamily: theme.fontes.regular,
                fontSize: 14,
              }}
            >
              Fique atento às condições do tempo
            </Text>
          </View>
          <View style={styles.iconeDestaque}>
            <Feather name="bell" size={24} color="white" />
          </View>
        </View>
        <View style={styles.localDestaque}>
          <View style={styles.TextoLocalDestaque}>
            <Feather name="map-pin" size={14} color="white" />
            <Text
              style={{
                color: "white",
                fontFamily: theme.fontes.semiNegrito,
                fontSize: 14,
              }}
            >
              {user?.cidade || "Sua Localização"}
            </Text>
          </View>
          <View style={{ marginLeft: "auto" }}>
            <Text
              style={{
                color: "white",
                fontFamily: theme.fontes.regular,
                fontSize: 12,
              }}
            >
              {alertasData.length} alertas ativos
            </Text>
          </View>
        </View>
      </LinearGradient>

      {loading || loadingUser ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color={theme.cores.foco} />
        </View>
      ) : (
        <FlatList
          style={styles.containerCard}
          data={alertasData}
          keyExtractor={(item, index) =>
            item.id ? String(item.id) : String(index)
          }
          renderItem={({ item }) => (
            <CardAlerta
              alerta={item}
              tipo={mapearTipoCard(item.tipo)}
              perigo={mapearPerigo(item.tipo)}
              theme={theme}
            />
          )}
          contentContainerStyle={{ padding: 20, flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing || loadingUser}
              onRefresh={onRefresh}
              colors={[darkMode ? "#fff" : "#222", theme.cores.foco]}
              tintColor={darkMode ? "#fff" : "#222"}
              progressBackgroundColor={darkMode ? "#222" : "#fff"}
            />
          }
          ListEmptyComponent={
            <View style={{ alignItems: "center", marginTop: 40 }}>
              <Feather name="check-circle" size={48} color={theme.cores.foco} />
              <Text
                style={{
                  color: theme.cores.texto,
                  fontFamily: theme.fontes.negrito,
                  fontSize: 16,
                  marginTop: 12,
                }}
              >
                Nenhum alerta climático no momento!
              </Text>
              <Text
                style={{
                  color: theme.cores.textoSecundario,
                  fontFamily: theme.fontes.regular,
                  fontSize: 14,
                  marginTop: 4,
                }}
              >
                Aproveite o tempo com segurança.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
};

export default AlertasScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  containerDestaque: {
    width: "100%",
    height: 180,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    padding: 30,
  },
  containerTextoDestaque: {
    gap: 3,
    flexDirection: "column",
  },
  iconeDestaque: {
    alignItems: "flex-end",
    justifyContent: "center",
    width: 48,
    height: 48,
    padding: 12,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  containerCimaDestaque: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  localDestaque: {
    width: "100%",
    height: 45,
    borderRadius: 16,
    marginTop: 15,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderWidth: 1.5,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingTop: 5,
  },
  TextoLocalDestaque: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
  },
  containerCard: {
    width: "100%",
  },
});
