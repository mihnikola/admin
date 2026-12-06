import { ColorsBarber } from "@/constants/Colors";
import { useCompany } from "@/contexts/CompanyContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import SharedBackButton from "@/shared-components/SharedBackButton";
import SharedTabHeader from "@/shared-components/SharedTabHeader";
import { TouchableOpacity } from "@/shared-components/TouchableOpacity";
import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Language = { code: "en" | "sr"; label: string };

const changeLanguage = () => {
  const { changeLocalization, localization } = useLocalization();
  const [search, setSearch] = useState("");
  const [filteredLanguages, setFilteredLanguages] = useState<Language[]>([]);

  const { company } = useCompany();

  const languageLabels = {
    sr: {
      en: "Engleski",
      sr: "Srpski",
    },
    en: {
      en: "English",
      sr: "Serbian",
    },
  };
  const labels = languageLabels[localization.code as keyof typeof languageLabels];
  const LANGUAGES: Language[] = [
    { code: "en", label: labels?.en || "English" },
    { code: "sr", label: labels?.sr || "Serbian" },
  ];
  const handleSearch = (text: string) => {
    setSearch(text);
    const filtered = LANGUAGES.filter((lang) =>
      lang.label.toLowerCase().includes(text.toLowerCase()),
    );
    setFilteredLanguages(filtered);
  };

  useEffect(() => {
    setFilteredLanguages(LANGUAGES);
  }, [localization.code]);

  return (
    <View style={styles.container}>
      <SharedBackButton
        onPress={router.back}
        width
        styleBtn={{ marginTop: 10, marginLeft: 10 }}
      />

      <SharedTabHeader
        image={company?.media?.coverImageSettings}
        title={localization.SETTINGS.changeLanguage.capture}
      />
      <TextInput
        style={styles.search}
        placeholder={localization?.SETTINGS?.changeLanguage.filterCapture}
        placeholderTextColor={ColorsBarber.dark.inActiveTextColor}
        value={search}
        onChangeText={handleSearch}
      />
      <FlatList
        data={filteredLanguages}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.languageItem}
            onPress={() => changeLocalization(item)}
          >
            <Text style={styles.languageText}>{item.label}</Text>
            {/* always rendered (transparent when not selected) so the row keeps its height */}
            <FontAwesome
              name="check-circle-o"
              size={28}
              color={localization.code === item.code ? ColorsBarber.dark.textColor : "transparent"}
            />
          </TouchableOpacity>
        )}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ColorsBarber.dark.background,
  },
  captureContainer: {
    position: "absolute",
    marginHorizontal: 15,
  },
  headerImage: {
    width: "100%",
    height: 180,
    opacity: 0.8,
  },
  capture: {
    fontSize: 25,
    color: ColorsBarber.dark.textColor,
    fontWeight: "500",
    paddingVertical: 130,
  },

  search: {
    color: ColorsBarber.dark.textColorInput,
    borderColor: ColorsBarber.dark.inActiveTextColor,
    backgroundColor: ColorsBarber.dark.inputField,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    margin: 20,
    fontSize: 20,
    fontFamily: "OldStandard-Bold",
  },

  languageItem: {
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 7,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: ColorsBarber.dark.item,
    borderWidth: 1,
    borderColor: ColorsBarber.dark.textColor,
  },
  languageText: {
    fontSize: 18,
    color: ColorsBarber.dark.textColor,
    fontFamily: "OldStandard-Bold",
  },
});

export default changeLanguage;
