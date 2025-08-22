import { useState } from "react";
import * as Location from "expo-location";
import { Alert } from "react-native";

export function useLocalizacao(valorInicial = "") {
  const [cidade, setCidade] = useState(valorInicial);
  const [buscando, setBuscando] = useState(false);

  const buscarLocalizacao = async () => {
    setBuscando(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permissão de localização negada.");
      setBuscando(false);
      return;
    }

    let localizacao = await Location.getCurrentPositionAsync({});
    let [reverseGeocode] = await Location.reverseGeocodeAsync(localizacao.coords);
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
  };

  return { cidade, setCidade, buscando, buscarLocalizacao };
}