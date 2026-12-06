import { ColorsBarber } from "@/constants/Colors";
import { TouchableOpacity } from "@/shared-components/TouchableOpacity";
import { useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Option = { value: string | number; label: string };
type CustomDropDownPickerProps = {
  options: Option[];
  selectedValue: Option["value"] | null | undefined;
  onValueChange: (value: Option["value"]) => void;
  placeholder?: string;
};

const CustomDropDownPicker = ({
  options,
  selectedValue,
  onValueChange,
  placeholder,
}: CustomDropDownPickerProps) => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleSelect = (value: Option["value"]) => {
    onValueChange(value);
    setModalVisible(false);
  };

  const selectedLabel = options.find(
    (opt) => opt.value === selectedValue,
  )?.label;

  return (
    <View style={styles.modalContainer}>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.dropdownButtonText,
            !selectedValue && styles.placeholder,
          ]}
        >
          {selectedLabel || placeholder}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={options}
              keyExtractor={(item) => String(item.value)}
               keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true} // 👈 KLJUČNO ZA RAD U SCROLLVIEW-U
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.optionButton}
                  onPress={() => handleSelect(item.value)}
                >
                  <Text style={styles.optionText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
  },
  dropdownButton: {
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: ColorsBarber.dark.item,
    justifyContent: "center",
    flexDirection: "row",
    alignContent: "center",
    alignItems: "center",
  },
  dropdownButtonText: {
    textAlign: "center",
    fontSize: 18,
    color: ColorsBarber.dark.textColor,
    fontFamily: "OldStandard-Bold",
  },
  placeholder: {
    color: "#ffffffff",
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  modalContent: {
    backgroundColor: ColorsBarber.dark.backgroundModal, // Corresponds to bg-gray-800
  },
  optionButton: {
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: ColorsBarber.dark.inActiveTextColor,
  },
  optionText: {
    fontSize: 18,
    textAlign: "center",
    color: ColorsBarber.dark.textColor,
    fontFamily: "OldStandard-Bold",
  },
});

export default CustomDropDownPicker;
