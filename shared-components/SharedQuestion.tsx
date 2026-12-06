import type { ReactNode } from "react";
import { ColorsBarber } from "@/constants/Colors";
import { Modal, StyleSheet, Text, View } from "react-native";
import { TouchableOpacity } from "./TouchableOpacity";

type SharedQuestionProps = {
  isOpen: boolean;
  onClose: () => void;
  icon?: ReactNode;
  title?: string;
  buttonTextYes: string;
  onLogOut: () => void;
  buttonTextNo: string;
  danger?: boolean;
  question?: string;
};

export const SharedQuestion = ({
  isOpen,
  onClose,
  icon,
  title,
  buttonTextYes,
  onLogOut,
  buttonTextNo,
  danger,
  question
}: SharedQuestionProps) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isOpen}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <View style={[styles.iconContainer, danger && styles.danger]}>{icon}</View>

          <Text style={styles.modalTitle}>{question || title}</Text>

          <View style={styles.buttons}>
            <TouchableOpacity onPress={onLogOut} style={styles.actionButtonNo}>
              <Text style={styles.actionButtonText}>{buttonTextYes}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onClose} style={styles.actionButton}>
              <Text style={styles.actionButtonText}>{buttonTextNo}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  buttons: {
    display: "flex",
    flexDirection: "row",
    gap: 20,
  },

  container: {
    flex: 1, // Takes up the whole screen
    backgroundColor: ColorsBarber.dark.background, // Corresponds to bg-gray-900
    alignItems: "center", // Centers content horizontally
    justifyContent: "center", // Centers content vertically
    padding: 16,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.75)", // Corresponds to bg-black bg-opacity-75
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  modalContent: {
    backgroundColor: ColorsBarber.dark.backgroundModal, // Corresponds to bg-gray-800
    borderRadius: 12, // Corresponds to rounded-xl
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 15, // For Android shadow
    padding: 32, // Corresponds to p-8
    maxWidth: 384, // Corresponds to max-w-sm
    width: "100%", // Corresponds to w-full
    alignItems: "center", // Centers text and icon
  },
  iconContainer: {
    width: 96, // Corresponds to w-24
    height: 96, // Corresponds to h-24
    backgroundColor: ColorsBarber.dark.item, // Corresponds to bg-blue-900 bg-opacity-30
    borderRadius: 9999, // Corresponds to rounded-full
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24, // Corresponds to mb-6
  },
  danger: {
    width: 96, // Corresponds to w-24
    height: 96, // Corresponds to h-24
    backgroundColor: "transparent", // Corresponds to bg-blue-900 bg-opacity-30
    borderRadius: 9999, // Corresponds to rounded-full
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24, // Corresponds to mb-6
  },
  modalTitle: {
    color: ColorsBarber.dark.textColor, // Corresponds to text-white
    fontFamily: "OldStandard-Regular",
    fontSize: 20, // Corresponds to text-3xl
    marginBottom: 16, // Corresponds to mb-4
    textAlign: "center",
    lineHeight: 36, // Corresponds to leading-tight
  },
  modalDescription: {
    color: "#9CA3AF", // Corresponds to text-gray-400
    fontSize: 18, // Corresponds to text-lg
    marginBottom: 32, // Corresponds to mb-8
    textAlign: "center",
  },
  actionButton: {
    width: "50%", // Corresponds to w-full
    backgroundColor: ColorsBarber.dark.btnBgColorDisabled,
    paddingVertical: 16, // Corresponds to py-4
    borderRadius: 8, // Corresponds to rounded-lg
    fontFamily: "OldStandard-Regular",
  },
  actionButtonNo: {
    width: "50%", // Corresponds to w-full
    backgroundColor: ColorsBarber.dark.btnBgColor,
    paddingVertical: 16, // Corresponds to py-4
    borderRadius: 8, // Corresponds to rounded-lg
    fontFamily: "OldStandard-Regular",
  },
  actionButtonText: {
    color: ColorsBarber.dark.textColor,
    fontSize: 18, // Corresponds to text-lg
    fontWeight: "600", // Corresponds to font-semibold
    textAlign: "center",
    fontFamily: "OldStandard-Regular",
  },
});
