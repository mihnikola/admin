import { ColorsBarber } from "@/constants/Colors";
import { useLocalization } from "@/contexts/LocalizationContext";
import { TouchableOpacity } from "@/shared-components/TouchableOpacity";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

type SearchInputProps = {
  search: string;
  setSearch: (text: string) => void;
  placeholderText?: string | null;
  onFocus?: () => void;
  onBlur?: () => void;
};

function SearchInputComponent({
  search,
  setSearch,
  placeholderText = null,
  onFocus,
  onBlur,
}: SearchInputProps) {
  const { localization } = useLocalization();
  return (
    <View style={styles.searchContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder={placeholderText || localization.CLIENTS.search}
        value={search}
        onChangeText={setSearch}
        placeholderTextColor={ColorsBarber.dark.inActiveTextColor}
        onFocus={onFocus}
        onBlur={onBlur}
      />

      {search.length > 0 && (
        <TouchableOpacity
          onPress={() => setSearch("")}
          style={styles.clearButton}
        >
          <Ionicons name="close-circle" size={22} color={ColorsBarber.dark.textColorInput} />
        </TouchableOpacity>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  searchContainer: {
    justifyContent: "center",

  },

  searchInput: {
    // backgroundColor: "#3f3f3f",
    backgroundColor: ColorsBarber.dark.inputField,
    borderWidth: 1,
    borderColor: ColorsBarber.dark.inActiveTextColor,
    borderRadius: 8,
    padding: 14,
    paddingRight: 45, // prostor za X ikonu
    fontSize: 18,
    color: ColorsBarber.dark.textColorInput,
    fontFamily: "OldStandard-Bold",
  },

  clearButton: {
    position: "absolute",
    right: 12,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
});
export default SearchInputComponent;
