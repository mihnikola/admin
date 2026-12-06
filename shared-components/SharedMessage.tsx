import type { ReactNode } from "react";
import { ColorsBarber } from "@/constants/Colors";
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { TouchableOpacity } from "./TouchableOpacity";

type SharedMessageProps = {
  isOpen: boolean;
  onClose?: () => void;
  icon?: ReactNode;
  title?: string;
  buttonText?: string;
  onConfirm: () => void;
  isLoading?: boolean;
};

export const SharedMessage = ({
  isOpen,
  onClose,
  icon,
  title,
  buttonText,
  onConfirm,
  isLoading,
}: SharedMessageProps) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isOpen}
      onRequestClose={onConfirm}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <View style={styles.iconContainer}>{icon}</View>

          <Text style={styles.modalTitle}>{title}</Text>
          <TouchableOpacity onPress={onConfirm} style={styles.actionButton}>
            {isLoading && (
              <ActivityIndicator
                size={25}
                color={ColorsBarber.dark.textColor}
              />
            )}
            {!isLoading && (
              <Text style={styles.actionButtonText}>{buttonText}</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.75)", // Corresponds to bg-black bg-opacity-75
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  modalContent: {
    backgroundColor: ColorsBarber.dark.backgroundModal, // Corresponds to bg-gray-800
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 15,
    padding: 32,
    maxWidth: 384,
    width: "100%",
    alignItems: "center",
  },

  iconContainer: {
    width: 96,
    height: 96,
    backgroundColor: ColorsBarber.dark.item, // Corresponds to bg-blue-900 bg-opacity-30
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },

  modalTitle: {
    color: ColorsBarber.dark.textColor, // Corresponds to bg-blue-900 bg-opacity-30
    fontSize: 18,
    marginBottom: 16,
    textAlign: "center",
    lineHeight: 36,
    fontFamily: "OldStandard-Regular",
  },
  actionButton: {
    width: "100%",
    backgroundColor: ColorsBarber.dark.btnBgColor,
    paddingVertical: 16,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionButtonText: {
    color: ColorsBarber.dark.textColor, // Corresponds to bg-blue-900 bg-opacity-30
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    fontFamily: "OldStandard-Regular",
  },
});
