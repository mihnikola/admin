import { useEffect } from "react";
import { type DimensionValue, type StyleProp, View, type ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { cardShadow, makeStyles, radii } from "@/theme";

type SkeletonProps = {
  width?: DimensionValue;
  height?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
};

/**
 * Ghost block for content that is still loading (`ds-skel`): `surfaceSunken`, slow opacity pulse
 * (static when the system asks for reduced motion). Hidden from screen readers.
 */
export function Skeleton({ width = "100%", height = 14, radius = radii.xs, style }: SkeletonProps) {
  const s = useStyles();
  const reduced = useReducedMotion();
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (reduced) return;
    opacity.value = withRepeat(withTiming(0.45, { duration: 800 }), -1, true);
    return () => cancelAnimation(opacity);
  }, [opacity, reduced]);

  const animated = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[s.block, { width, height, borderRadius: radius }, animated, style]}
    />
  );
}

/** Card-shaped ghost: leading square/circle + two text lines (list rows, request cards). */
export function SkeletonRow({ leading = "circle", lines = 2 }: { leading?: "circle" | "tile" | "none"; lines?: 1 | 2 | 3 }) {
  const s = useStyles();
  return (
    <View style={s.card}>
      {leading === "circle" && <Skeleton width={40} height={40} radius={20} />}
      {leading === "tile" && <Skeleton width={56} height={64} radius={radii.md} />}
      <View style={s.lines}>
        <Skeleton width="55%" height={16} />
        {lines > 1 && <Skeleton width="80%" height={12} />}
        {lines > 2 && <Skeleton width="35%" height={12} />}
      </View>
    </View>
  );
}

/** N ghost rows, for list screens while the first page loads. */
export function SkeletonList({ count = 5, ...row }: { count?: number } & Parameters<typeof SkeletonRow>[0]) {
  return (
    <View>
      {Array.from({ length: count }, (_, i) => (
        <SkeletonRow key={i} {...row} />
      ))}
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  block: { backgroundColor: colors.surfaceSunken },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    ...cardShadow(colors),
  },
  lines: { flex: 1, gap: 8 },
}));
