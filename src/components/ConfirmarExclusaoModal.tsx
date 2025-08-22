import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { useThemeApp } from "../context/ThemeContext";

interface Props {
  visivel: boolean;
  onConfirmar: () => void;
  onCancelar: () => void;
}



export const ConfirmarExclusaoModal: React.FC<Props> = ({
  visivel,
  onConfirmar,
  onCancelar,
}) => {
  const { theme } = useThemeApp(); 

  return (
    <Modal visible={visivel} transparent animationType="fade">
      <View style={[styles.overlay, { backgroundColor: theme.cores.overlay }]}>
        <View style={[styles.modal, { backgroundColor: theme.cores.cartao }]}>
          <View style={styles.iconeContainer}>
            <View style={styles.iconeBg}>
              <Feather name="trash-2" size={32} color={theme.cores.vermelho} />
            </View>
          </View>
          <Text style={[styles.titulo,{color: theme.cores.texto}]}>Excluir Conta</Text>
          <Text style={[styles.texto,{color: theme.cores.texto}]}>
            Tem certeza que deseja excluir sua conta? Esta ação não pode ser
            desfeita.
          </Text>
          <TouchableOpacity style={styles.botaoExcluir} onPress={onConfirmar}>
            <Text style={styles.textoExcluir}>Sim, excluir conta</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botaoCancelar} onPress={onCancelar}>
            <Text style={styles.textoCancelar}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "85%",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
    elevation: 8,
  },
  iconeContainer: {
    alignItems: "center",
    marginBottom: 8,
  },
  iconeBg: {
    borderRadius: 50,
    padding: 16,
    marginBottom: 8,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  texto: {
    fontSize: 15,
    textAlign: "center",
    marginBottom: 20,
  },
  botaoExcluir: {
    backgroundColor: "#e53935",
    borderRadius: 10,
    paddingVertical: 12,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  textoExcluir: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  botaoCancelar: {
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    paddingVertical: 12,
    width: "100%",
    alignItems: "center",
  },
  textoCancelar: {
    color: "#222",
    fontSize: 16,
    fontWeight: "bold",
  },
});
