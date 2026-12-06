import { TextInput, View } from "react-native";

import { Icon, Pressable } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fonts, makeStyles, radii, useTheme } from "@/theme";

type SearchInputProps = {
  search: string;
  setSearch: (text: string) => void;
  placeholderText?: string | null;
  onFocus?: () => void;
  onBlur?: () => void;
};

/** `ds-search`: sunken pill with a search icon and a clear button. */
function SearchInputComponent({ search, setSearch, placeholderText = null, onFocus, onBlur }: SearchInputProps) {
  const s = useStyles();
  const { colors } = useTheme();
  const { localization } = useLocalization();
  return (
    <View style={s.box}>
      <Icon name="search" size="sm" color="inkMuted" />
      <TextInput
        style={s.input}
        placeholder={placeholderText || localization.CLIENTS.search}
        value={search}
        onChangeText={setSearch}
        placeholderTextColor={colors.inkFaint}
        onFocus={onFocus}
        onBlur={onBlur}
        autoCorrect={false}
      />
      {search.length > 0 && (
        <Pressable onPress={() => setSearch("")} hitSlop={8} accessibilityLabel="Clear">
          <Icon name="close" size="sm" color="inkMuted" />
        </Pressable>
      )}
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  box: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    height: 44,
    paddingHorizontal: 14,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceSunken,
  },
  input: { flex: 1, fontFamily: fonts.sans, fontSize: 16, color: colors.ink, paddingVertical: 0 },
}));

export default SearchInputComponent;
