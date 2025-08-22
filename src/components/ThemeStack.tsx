import { View, StatusBar as RNStatusBar } from "react-native";
import { useThemeApp } from "../context/ThemeContext";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";



const ThemeStack = () => {
    const { theme, darkMode } = useThemeApp();

    return (
        <View style={{ flex: 1, backgroundColor: theme.cores.fundo }}>         
            <StatusBar style={darkMode ? "light" : "dark"} />
            <Stack
                screenOptions={{
                    headerShown: false,
                    animation: "ios_from_right",
                    contentStyle: { backgroundColor: theme.cores.fundo },
                }}
            >
                <Stack.Screen name="index" options={{ title: "inicio" }} />
            </Stack>
        </View>
    );
};

export default ThemeStack;