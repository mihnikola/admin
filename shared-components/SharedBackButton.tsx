import { ColorsBarber } from "@/constants/Colors";
import { MaterialIcons } from "@expo/vector-icons";
import { type StyleProp, StyleSheet, type ViewStyle } from "react-native";
import { TouchableOpacity } from "./TouchableOpacity";

type SharedBackButtonProps = {
  onPress: () => void;
  styleBtn?: StyleProp<ViewStyle>;
  width?: boolean;
  absolutePosition?: boolean;
};

const SharedBackButton = ({ onPress, styleBtn, width, absolutePosition = true }: SharedBackButtonProps) => {
  return (
    <TouchableOpacity
      style={[absolutePosition && styles.btnStyle, styleBtn, width && styles.width]}
      hitSlop={20}
      onPress={onPress}
    >
      <MaterialIcons name="arrow-back" size={25} color={ColorsBarber.dark.textColor} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  width:{
    width: 30,
  },
  btnStyle: {
    zIndex: 9999,
    position: "absolute",
    left: 5,
    top: 20,
  },
});

export default SharedBackButton;