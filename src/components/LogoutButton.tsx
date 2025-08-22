import { Pressable, Text, StyleSheet } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { ThemeType } from "../types/theme";

type LogoutButtonProps = {
    onPress: () => void;
    darkMode: boolean;
    theme: ThemeType;
};

export function LogoutButton({ onPress, darkMode, theme }: LogoutButtonProps) {
return (
    <Pressable
    onPress={onPress}
    style={({ pressed }) => [
        styles.sairConta,
        {
        backgroundColor: pressed ? darkMode ? "#fff" : "#rgba(207, 207, 207, 0.38)": theme.cores.cartao,
        },
    ]}
    >
    <Feather name="log-out" size={20} color={theme.cores.vermelho} />
    <Text
        style={{
        fontFamily: theme.fontes.regular,
        color: theme.cores.vermelho,
        fontSize: 16,
        marginLeft: 10,
        }}
    >
        Sair da Conta
    </Text>
    <Feather
        name="chevron-right"
        size={20}
        color={theme.cores.vermelho}
        style={styles.switch}
    />
    </Pressable>
);
}

const styles = StyleSheet.create({
sairConta: {
    width: "100%",
    height: 50,
    borderRadius: 8,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
},
switch: {
    marginLeft: "auto",
},
});
