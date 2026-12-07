import { BlurTargetView, BlurView } from "expo-blur";
import { type ComponentRef, createContext, type ReactNode, type RefObject, useContext, useEffect, useRef, useState } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";

import { makeStyles, useTheme } from "@/theme";

/** Blur strength under dialogs and sheets (1–100). Tuned by eye: 30 keeps the screen recognisable. */
const BLUR_INTENSITY = 30;
/**
 * Android (Dimezis BlurView) divides the intensity by this factor and blurs a 4x downscaled copy;
 * with the library default (4) the radius is ~7px and the upscaled result looks grainy.
 * 1 = the full radius, a smooth blur.
 */
const ANDROID_REDUCTION = 1;
/** Fade of the blurred backdrop, in and out. */
export const BACKDROP_FADE_MS = 220;

type TargetRef = RefObject<ComponentRef<typeof View> | null>;
const BlurTargetContext = createContext<TargetRef | null>(null);

/**
 * Wraps the app content so modals can blur it. On Android a BlurView needs an explicit target
 * (the view it samples); iOS blurs whatever is behind it and ignores the target.
 */
export function BlurRoot({ children }: { children: ReactNode }) {
  const target: TargetRef = useRef<ComponentRef<typeof View>>(null);
  return (
    <BlurTargetContext.Provider value={target}>
      <BlurTargetView ref={target} style={styles.fill}>
        {children}
      </BlurTargetView>
    </BlurTargetContext.Provider>
  );
}

/**
 * Backdrop of a modal (Dialog, BottomSheet): blurred app content + a lighter scrim on top,
 * so the panel stands out without hiding the screen completely.
 */
export function Backdrop({ visible = true }: { visible?: boolean }) {
  const { scheme } = useTheme();
  const s = useStyles();
  const target = useContext(BlurTargetContext);
  const [opacity] = useState(() => new Animated.Value(0));
  useEffect(() => {
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: BACKDROP_FADE_MS,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [visible, opacity]);
  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity }]} pointerEvents="none">
      <BlurView
        style={StyleSheet.absoluteFill}
        intensity={BLUR_INTENSITY}
        tint={scheme === "dark" ? "dark" : "light"}
        blurTarget={target ?? undefined}
        blurMethod="dimezisBlurViewSdk31Plus"
        blurReductionFactor={ANDROID_REDUCTION}
      />
      <View style={[StyleSheet.absoluteFill, s.scrim]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });

const useStyles = makeStyles((colors) => ({
  // half of the usual scrim: the blur carries the separation
  scrim: { backgroundColor: colors.scrim, opacity: 0.5 },
}));
