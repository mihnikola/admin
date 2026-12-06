import { useEffect, useRef } from "react";
import {
  type GestureResponderEvent,
  TouchableOpacity as RNTouchableOpacity,
  type TouchableOpacityProps,
} from "react-native";

/** Quiet period after a tap; taps inside it are ignored (prevents double submits / double navigation). */
export const PRESS_LOCK_MS = 500;

export type PressableProps = TouchableOpacityProps;

/**
 * TouchableOpacity with a press lock. The first tap runs `onPress`; any further tap within
 * PRESS_LOCK_MS is ignored **and restarts the lock**, so rapid repeated tapping never fires twice —
 * `onPress` runs again only after PRESS_LOCK_MS without taps.
 * Use this instead of react-native's TouchableOpacity everywhere.
 */
export function Pressable({ onPress, ...rest }: PressableProps) {
  const lockedRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handlePress = (event: GestureResponderEvent) => {
    const wasLocked = lockedRef.current;

    lockedRef.current = true;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      lockedRef.current = false;
    }, PRESS_LOCK_MS);

    if (wasLocked) {
      return;
    }

    onPress?.(event);
  };

  return <RNTouchableOpacity {...rest} onPress={handlePress} />;
}