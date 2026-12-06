import React from "react";
import { StyleSheet } from "react-native";
import { Text } from "react-native";
import { View } from "react-native";
import { ColorsBarber } from "@/constants/Colors";
import { useLocalization } from "@/contexts/LocalizationContext";

type ServiceLine = { service?: { price?: number; duration?: number } };
type SummaryServicesProps = {
  service?: { price?: number; duration?: number };
  data?: ServiceLine[];
  totalDuration?: number;
  totalPrice?: number;
};

function SummaryServices({ service, data, totalDuration, totalPrice }: SummaryServicesProps) {
   const totals = data?.reduce(
    (acc: { totalPrice: number; totalDuration: number }, current: ServiceLine) => {
      acc.totalPrice += current?.service?.price ?? 0;
      acc.totalDuration += current?.service?.duration ?? 0;
      return acc;
    },
    { totalPrice: 0, totalDuration: 0 },
  );
  const { localization } = useLocalization();
  return (
    <View>
      <View style={styles.dividerContainer}>
        <View style={styles.dividerLine} />
      </View>
      <View
        style={{
          justifyContent: "space-between",
          paddingHorizontal: 20,
          paddingVertical: 10,
        }}
      >
        <View
          style={{
            justifyContent: "space-between",
            flexDirection: "row",
          }}
        >
          <View>
            <Text style={styles.textLabel}>
              {localization.SERVICES.totalDuration}
            </Text>
          </View>
          <View>
            {totalDuration && <Text style={styles.text}>{totalDuration}{" min"}</Text>}
            {!totalDuration && (
              <Text style={styles.text}>
                {(totals?.totalDuration ?? 0) + (service?.duration ?? 0) ||
                  service?.duration}
                {" min"}
              </Text>
            )}
          </View>
        </View>
        <View
          style={{
            justifyContent: "space-between",
            flexDirection: "row",
          }}
        >
          <View>
            <Text style={styles.textLabel}>
              {localization.SERVICES.totalPrice}
            </Text>
          </View>
          <View>
            {totalPrice && <Text style={styles.text}>{totalPrice}{" rsd"}</Text>}
            {!totalPrice && (
              <Text style={styles.text}>
                {(totals?.totalPrice ?? 0) + (service?.price ?? 0) || service?.price}
                {" rsd"}
              </Text>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 0,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#333",
  },
  dividerText: {
    color: ColorsBarber.dark.textColor,
    marginHorizontal: 10,
    fontSize: 15,
    fontFamily: "OldStandard-Bold",
  },
  text: {
    color: ColorsBarber.dark.textColor,
    fontSize: 18,
    fontFamily: "OldStandard-Regular",
  },
  textLabel: {
    color: ColorsBarber.dark.textColor,
    fontSize: 18,
    fontFamily: "OldStandard-Bold",
  },
});
export default SummaryServices;
