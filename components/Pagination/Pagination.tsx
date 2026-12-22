import { View } from "react-native";
import Animated, { Extrapolation, interpolate, type SharedValue, useAnimatedStyle } from "react-native-reanimated";

import { makeStyles } from "@/theme";

type PaginationProps = { data: unknown[]; x: SharedValue<number>; screenWidth: number };

function Dot({ i, x, screenWidth }: { i: number; x: SharedValue<number>; screenWidth: number }) {
  const s = useStyles();
  const animatedDotStyle = useAnimatedStyle(() => {
    const range = [(i - 1) * screenWidth, i * screenWidth, (i + 1) * screenWidth];
    return {
      width: interpolate(x.value, range, [8, 24, 8], Extrapolation.CLAMP),
      opacity: interpolate(x.value, range, [0.35, 1, 0.35], Extrapolation.CLAMP),
    };
  });
  return <Animated.View style={[s.dot, animatedDotStyle]} />;
}

/** Intro slide dots: the active one stretches. */
const Pagination = ({ data, x, screenWidth }: PaginationProps) => {
  const s = useStyles();
  return (
    <View style={s.row}>
      {data.map((_, i) => (
        <Dot key={i} i={i} x={x} screenWidth={screenWidth} />
      ))}
    </View>
  );
};

export default Pagination;

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: "row", height: 40, alignItems: "center", gap: 8 },
  dot: { height: 8, borderRadius: 4, backgroundColor: colors.ink },
}));
