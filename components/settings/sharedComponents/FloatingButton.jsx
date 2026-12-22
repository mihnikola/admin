import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon, Pressable } from "@/components/ui";
import { makeStyles, radii } from "@/theme";

/** Round `ds-fab` with a plus (add item on list screens without a tab bar). */
export default function FloatingButton({ onPress }) {
  const s = useStyles();
  const insets = useSafeAreaInsets();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={[s.fab, { bottom: 20 + insets.bottom }]}>
      <Icon name="plus" size={26} color="onPrimary" />
    </Pressable>
  );
}

const useStyles = makeStyles((colors) => ({
  fab: {
    position: "absolute",
    right: 16,
    width: 56,
    height: 56,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
}));
