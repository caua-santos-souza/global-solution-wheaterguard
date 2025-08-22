import { View, Text, Switch, StyleSheet } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { ThemeType } from "../types/theme";

type ConfigOptionProps = {
  icon: React.ComponentProps<typeof Feather>["name"];
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  theme: ThemeType;
  isLast?: boolean;
};

export function ConfigOption({ icon, label, value, onValueChange, theme, isLast }: ConfigOptionProps) {
  return (
    <View
      style={[
        styles.containerConfiguracoes,
        { borderColor: theme.cores.bordaDivisoria, borderBottomWidth: isLast ? 0 : 1 },
      ]}
    >
      <Feather name={icon} size={20} color={theme.cores.texto} />
      <Text style={{
        fontFamily: theme.fontes.regular,
        color: theme.cores.texto,
        fontSize: 16,
      }}>
        {label}
      </Text>
      <Switch
        style={styles.switch}
        value={value}
        onValueChange={onValueChange}
        thumbColor={theme.nome === "escuro" ? theme.cores.texto : theme.cores.textoBranco}
        trackColor={{
          false: theme.cores.overlay,
          true: theme.cores.secundaria,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  containerConfiguracoes: {
    flexDirection: "row",
    height: 50,
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    borderBottomWidth: 1,
  },
  switch: {
    marginLeft: "auto",
  },
});