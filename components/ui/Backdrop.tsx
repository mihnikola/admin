import { BlurTargetView, BlurView } from "expo-blur";
import { type ComponentRef, createContext, type ReactNode, type RefObject, useContext, useRef } from "react";
import { StyleSheet, View } from "react-native";

import { makeStyles, useTheme } from "@/theme";

/** Blur strength under dialogs and sheets (1–100). Tuned by eye: 30 keeps the screen recognisable. */
const BLUR_INTENSITY = 30;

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
export function Backdrop() {
  const { scheme } = useTheme();
  const s = useStyles();
  const target = useContext(BlurTargetContext);
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <BlurView
        style={StyleSheet.absoluteFill}
        intensity={BLUR_INTENSITY}
        tint={scheme === "dark" ? "dark" : "light"}
        blurTarget={target ?? undefined}
        blurMethod="dimezisBlurViewSdk31Plus"
      />
      <View style={[StyleSheet.absoluteFill, s.scrim]} />
    </View>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });

const useStyles = makeStyles((colors) => ({
  // half of the usual scrim: the blur carries the separation
  scrim: { backgroundColor: colors.scrim, opacity: 0.5 },
}));
