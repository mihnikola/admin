import React from "react";
import { StyleSheet, Text, View } from "react-native";
import SharedCoverImage from "./SharedCoverImage";
import { ColorsBarber } from "@/constants/Colors";

function SharedTabHeader({ image, title }: { image?: string; title: string }) {
  return (
    <>
      <SharedCoverImage image={image} />
      <View style={styles.captureContainer}>
        <Text style={styles.capture}>{title}</Text>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  captureContainer: {
    position: "absolute",
    marginHorizontal: 20, // Side padding for the list
  },
  capture: {
    fontSize: 32,
    color: ColorsBarber.dark.textColor,
    fontFamily: "OldStandard-Bold",
    paddingVertical: 143,
  },
});
export default SharedTabHeader;
