import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useThemeApp } from "../../context/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useContext, useEffect, useState } from "react";
import { MqttContext } from "../../mqtt/Context/MqttContext";
import { StatusIndicador } from "../../components/StatusIndicator";
import AsyncStorage from "@react-native-async-storage/async-storage";
import IotCard from "../../components/IotCard";
import { useAuthGuard } from "../../hooks/useAuthGuard";

const iot = () => {
  useAuthGuard();
  const { theme } = useThemeApp();
  const { connect, subscribe, status } = useContext(MqttContext);
  const [temperatura, setTemperatura] = useState("0°C");
  const [umidade, setUmidade] = useState("0%");
  const [ultimaAtualizacao, setUltimaAtualizacao] = useState<Date | null>(null);
  const statusConexao = (status || "").toLowerCase();

  function tempoDecorrido(date: Date | null) {
    if (!date) return "Nunca";
    const diff = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diff < 60) return "agora mesmo";
    if (diff < 3600) return `${Math.floor(diff / 60)} min atrás`;
    return `${Math.floor(diff / 3600)} h atrás`;
  }

  useEffect(() => {
    connect({
      host: "broker.hivemq.com",
      port: 8884,
      path: "/mqtt",
      protocol: "wss",
    });
  }, []);

  useEffect(() => {
    if (status === "connected") {
      subscribe("weatherguard/monitoramento/clima", (topic, message) => {
        try {
          const data = JSON.parse(message);
          if (data.temperatura) {
            setTemperatura(`${data.temperatura}°C`);
            AsyncStorage.setItem("ultimaTemperatura", `${data.temperatura}°C`);
          }
          if (data.umidade) {
            setUmidade(`${data.umidade}%`);
            AsyncStorage.setItem("ultimaUmidade", `${data.umidade}%`);
          }
          const agora = new Date();
          setUltimaAtualizacao(agora);
          AsyncStorage.setItem("ultimaAtualizacao", agora.toISOString());
        } catch (error) {
          console.error("Erro ao parsear mensagem MQTT:", error);
        }
      });
    }
  }, [status, subscribe]);

  useEffect(() => {
    AsyncStorage.getItem("ultimaAtualizacao").then((data) => {
      if (data) setUltimaAtualizacao(new Date(data));
      AsyncStorage.getItem("ultimaTemperatura").then((data) => {
        if (data) setTemperatura(data);
      });
      AsyncStorage.getItem("ultimaUmidade").then((data) => {
        if (data) setUmidade(data);
      });
    });
  }, []);

  const valorTemp = Number(temperatura.replace("°C", ""));
  const valorUmid = Number(umidade.replace("%", ""));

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
        <Text
          style={{
            color: "white",
            fontFamily: theme.fontes.negrito,
            fontSize: 24,
          }}
        >
          Painel IoT
        </Text>
        <View style={styles.TextoLocalDestaque}>
          <Feather name="map-pin" size={14} color="white" />
          <Text
            style={{
              color: "white",
              fontFamily: theme.fontes.regular,
              fontSize: 14,
            }}
          >
            São Paulo - SP
          </Text>
        </View>
      </LinearGradient>
      <ScrollView style={styles.containerIoT}
      showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.statusCard,
            {
              backgroundColor: theme.cores.cartao,
              borderColor: theme.cores.borda,
            },
          ]}
        >
          <View style={styles.containerTextoStatus}>
            <Text
              style={{
                color: theme.cores.texto,
                fontFamily: theme.fontes.semiNegrito,
                fontSize: 18,
              }}
            >
              WeatherGuard-001
            </Text>
            <Text
              style={{
                color: theme.cores.textoCinza,
                fontFamily: theme.fontes.regular,
                fontSize: 14,
              }}
            >
              Última atualização: {tempoDecorrido(ultimaAtualizacao)}
            </Text>
          </View>
          <View style={styles.status}>
            <Feather
              name="wifi"
              size={24}
              color={
                statusConexao === "subscribed"
                  ? theme.cores.verde
                  : theme.cores.vermelho
              }
            />
            <Text
              style={{
                color:
                  statusConexao === "subscribed"
                    ? theme.cores.verde
                    : theme.cores.vermelho,
              }}
            >
              {statusConexao === "subscribed" ? "Online" : "Offline"}
            </Text>
          </View>
        </View>
        <IotCard
          icon={
            <Feather
              name="thermometer"
              size={28}
              color="white"
              style={{
                backgroundColor: "#FF4500",
                borderRadius: 100,
                width: 60,
                height: 60,
                textAlign: "center",
                textAlignVertical: "center",
              }}
            />
          }
          titulo="Temperatura"
          valor={temperatura}
          status={
            <StatusIndicador
              valor={valorTemp}
              tipo="temperatura"
              theme={theme}
            />
          }
          theme={theme}
        />

        <IotCard
          icon={
            <MaterialCommunityIcons
              name="water-check-outline"
              size={28}
              color="white"
              style={{
                backgroundColor: "#00BFFF",
                borderRadius: 100,
                width: 60,
                height: 60,
                textAlign: "center",
                textAlignVertical: "center",
              }}
            />
          }
          titulo="Umidade"
          valor={umidade}
          status={
            <StatusIndicador valor={valorUmid} tipo="umidade" theme={theme} />
          }
          theme={theme}
        >
          <View style={{ marginTop: 16 }}>
            <View
              style={{
                width: "100%",
                height: 8,
                backgroundColor: theme.cores.fundoAlternativo,
                borderRadius: 8,
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  width: `${valorUmid}%`,
                  height: "100%",
                  backgroundColor: "#00BFFF",
                  borderRadius: 8,
                }}
              />
            </View>
          </View>
        </IotCard>
        <View
          style={[
            styles.containerInfo,
            {
              backgroundColor: theme.cores.cartao,
              borderColor: theme.cores.borda,
            },
          ]}
        >
          <Text
            style={{
              color: theme.cores.texto,
              fontFamily: theme.fontes.regular,
              textAlign: "center",
              fontSize: 14,
            }}
          >
            Os dados são atualizados pelo IoT a cada 5 minutos
          </Text>
          <Text
            style={{
              color: theme.cores.textoCinza,
              fontFamily: theme.fontes.regular,
              textAlign: "center",
              fontSize: 12,
            }}
          >
            Certifique-se de que seu dispositivo IoT está conectado à rede
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default iot;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  containerDestaque: {
    width: "100%",
    height: 120,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    padding: 30,
  },
  TextoLocalDestaque: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
  },
  containerIoT: {
    width: "100%",
    height: "100%",
    padding: 30,
  },
  statusCard: {
    width: "100%",
    height: 100,
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    flexDirection: "row",
  },
  containerTextoStatus: {
    justifyContent: "center",
  },
  status: {
    position: "absolute",
    flexDirection: "row",
    gap: 5,
    padding: 30,
    marginLeft: "70%",
    alignItems: "flex-end",
  },
  containerInfo: {
    width: "100%",
    height: "auto",
    borderRadius: 16,
    borderWidth: 1,
    padding: 30,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    marginTop: 25,
    marginBottom: 50,
    alignItems: "center",
    justifyContent: "center",
  },
});
