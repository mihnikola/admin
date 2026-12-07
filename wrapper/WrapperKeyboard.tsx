import type React from "react";
import type { ComponentType } from "react";
import { KeyboardAvoidingView, Platform } from "react-native";

import { useTheme } from "@/theme";

/** HOC: keyboard-avoiding container on the theme background. */
export default function withKeyboardAvoid<T>(WrapperComponent: ComponentType<T>) {
  return function WithKeyboardAvoid(props: T & React.JSX.IntrinsicAttributes) {
    const { colors } = useTheme();
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1, backgroundColor: colors.bg }}
        keyboardVerticalOffset={10}
      >
        <WrapperComponent {...props} />
      </KeyboardAvoidingView>
    );
  };
}
