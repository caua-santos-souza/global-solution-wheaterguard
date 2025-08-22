import { useRouter } from "expo-router";
import { TouchableOpacity, StyleSheet } from "react-native";
import { useThemeApp } from "../context/ThemeContext";
import Feather from "@expo/vector-icons/Feather";

export default function Voltar()  {
    const { theme, darkMode } = useThemeApp();
    const router = useRouter();
    return (
        <TouchableOpacity
            style={[
                styles.voltar,
                { backgroundColor: theme.cores.cartao },
                !darkMode && { elevation: 3 } 
            ]}
            onPress={() => router.back()}
        >
            <Feather name="arrow-left" size={26} color={theme.cores.primaria} />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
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
}
});
