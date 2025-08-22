import { View, StyleSheet } from "react-native";
import { Tabs } from "expo-router";
import Feather from '@expo/vector-icons/Feather';
import { useThemeApp } from "../../context/ThemeContext";

const RootLayout = () => {
  const { theme } = useThemeApp();

return (
    <View style={styles.container}>
    <Tabs
        screenOptions={{
        title: "",
        headerShown: false,
        animation: "none",
        tabBarActiveTintColor: theme.cores.foco,
        tabBarStyle: {
            backgroundColor: theme.cores.cartao,
            height: "8%"
        },
        }}
    >
        <Tabs.Screen
            name="alertas"
            options={{
            tabBarLabel: "Alertas",
            tabBarIcon: ({ color }) => (
                <Feather name="alert-circle" size={24} color={color} />
            ),
            }}
        />
        <Tabs.Screen
            name="iot"
            options={{
            tabBarLabel: "IoT",
            tabBarIcon: ({ color }) => (
                <Feather name="radio" size={24} color={color} />
            ),
            }}
        />
        <Tabs.Screen
            name="settings"
            options={{
            tabBarLabel: "Configurações",
            tabBarIcon: ({ color }) => (
                <Feather name="settings" size={24} color={color} />
            ),
            }}
        />
    </Tabs>
    </View>
);
};

const styles = StyleSheet.create({
container: {
    flex: 1,
},
});

export default RootLayout;
