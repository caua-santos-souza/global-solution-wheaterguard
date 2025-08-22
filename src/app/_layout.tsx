import { ThemeProvider } from "../context/ThemeContext";
import * as Font from "expo-font";
import { useEffect, useState } from "react";
import ThemeStack from "../components/ThemeStack";
import { MqttProvider } from "../mqtt/Context/MqttContext";
import React from "react";

export default function RootLayout() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      await Font.loadAsync({
        "Poppins-Regular": require("../../assets/fonts/Poppins-Regular.ttf"),
        "Poppins-Bold": require("../../assets/fonts/Poppins-Bold.ttf"),
        "Poppins-SemiBold": require("../../assets/fonts/Poppins-SemiBold.ttf"),
        "Poppins-Medium": require("../../assets/fonts/Poppins-Medium.ttf"),
      });
      setFontsLoaded(true);
    })();
  }, []);

  if (!fontsLoaded) return null;

  return (
    <ThemeProvider>
      <MqttProvider>
        <ThemeStack />
      </MqttProvider>
    </ThemeProvider>
  );
}
