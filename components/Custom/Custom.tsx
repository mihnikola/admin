import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { type FlatList, Pressable } from "react-native";
import Animated, {
  type AnimatedRef,
  type SharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { Icon } from "@/components/ui";
import { useLocalization } from "@/contexts/LocalizationContext";
import { buttonText, fonts, makeStyles } from "@/theme";

type CustomButtonProps = {
  flatListRef: AnimatedRef<FlatList<any>>;
  flatListIndex: SharedValue<number>;
  dataLength: number;
};

/** Intro "next" button: round arrow that grows into "Započni" on the last slide. */
const CustomButton = ({ flatListRef, flatListIndex, dataLength }: CustomButtonProps) => {
  const s = useStyles();
  const { localization } = useLocalization();

  const buttonAnimationStyle = useAnimatedStyle(() => ({
    width: flatListIndex.value === dataLength - 1 ? withSpring(150) : withSpring(56),
  }));
  const arrowAnimationStyle = useAnimatedStyle(() => {
    const last = flatListIndex.value === dataLength - 1;
    return {
      opacity: last ? withTiming(0) : withTiming(1),
      transform: [{ translateX: last ? withTiming(100) : withTiming(0) }],
    };
  });
  const textAnimationStyle = useAnimatedStyle(() => {
    const last = flatListIndex.value === dataLength - 1;
    return {
      opacity: last ? withTiming(1) : withTiming(0),
      transform: [{ translateX: last ? withTiming(0) : withTiming(-100) }],
    };
  });

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        if (flatListIndex.value < dataLength - 1) {
          flatListRef.current?.scrollToIndex({ index: flatListIndex.value + 1 });
        } else {
          AsyncStorage.setItem("initialToken", "true");
          router.replace("/(tabs)/(01_home)");
        }
      }}
    >
      <Animated.View style={[s.container, buttonAnimationStyle]}>
        <Animated.Text style={[s.text, textAnimationStyle]}>{localization.HOME.startBtn}</Animated.Text>
        <Animated.View style={[s.arrow, arrowAnimationStyle]}>
          <Icon name="arrowRight" size="md" color="onPrimary" />
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
};

export default CustomButton;

const useStyles = makeStyles((colors) => ({
  container: {
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  arrow: { position: "absolute" },
  text: {
    position: "absolute",
    fontFamily: fonts.sansSemiBold,
    fontSize: 16,
    color: colors.onPrimary,
    ...buttonText(16),
  },
}));
