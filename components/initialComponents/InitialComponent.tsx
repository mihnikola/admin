import { useEffect } from "react";
import { type FlatList, type FlatListProps, Text, View, useWindowDimensions } from "react-native";
import Animated, {
  Extrapolation,
  type SharedValue,
  interpolate,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

import { Screen, Skeleton } from "@/components/ui";
import { displayText, fonts, makeStyles, radii } from "@/theme";
import CustomButton from "../Custom/Custom";
import Pagination from "../Pagination/Pagination";
import useInitialData from "./useInitialData";

type InitialItem = { _id: string; image: string; title: string; text: string };
type ViewableItemsChanged = NonNullable<FlatListProps<InitialItem>["onViewableItemsChanged"]>;

function Slide({ item, index, x, width }: { item: InitialItem; index: number; x: SharedValue<number>; width: number }) {
  const s = useStyles();
  const imageSize = width - 48;

  const fade = useAnimatedStyle(() => {
    const range = [(index - 1) * width, index * width, (index + 1) * width];
    return {
      opacity: interpolate(x.value, range, [0, 1, 0], Extrapolation.CLAMP),
      transform: [{ translateY: interpolate(x.value, range, [80, 0, 80], Extrapolation.CLAMP) }],
    };
  });

  return (
    <View style={[s.slide, { width }]}>
      <Animated.Image
        source={{ uri: item.image }}
        style={[{ width: imageSize, height: imageSize, borderRadius: radii.lg }, fade]}
      />
      <Animated.View style={[s.copy, fade]}>
        <Text style={s.title}>{item.title}</Text>
        <Text style={s.text}>{item.text}</Text>
      </Animated.View>
    </View>
  );
}

/** First-run intro carousel (slides come from GET /initial). */
const InitialComponent = () => {
  const s = useStyles();
  const { getInitialData, initialData } = useInitialData();

  const { width } = useWindowDimensions();
  const flatListRef = useAnimatedRef<FlatList<InitialItem>>();
  const x = useSharedValue(0);
  const flatListIndex = useSharedValue(0);

  useEffect(() => {
    getInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onViewableItemsChanged: ViewableItemsChanged = ({ viewableItems }) => {
    const index = viewableItems[0]?.index;
    if (typeof index === "number") flatListIndex.value = index;
  };

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      x.value = event.contentOffset.x;
    },
  });

  if (!initialData?.length) {
    return (
      <Screen>
        <View style={s.slide}>
          <Skeleton width={width - 48} height={width - 48} radius={radii.lg} />
          <View style={[s.copy, { alignItems: "center", gap: 10 }]}>
            <Skeleton width="60%" height={24} />
            <Skeleton width="85%" height={14} />
            <Skeleton width="70%" height={14} />
          </View>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <Animated.FlatList
        ref={flatListRef}
        onScroll={onScroll}
        data={initialData}
        renderItem={({ item, index }) => <Slide item={item} index={index} x={x} width={width} />}
        keyExtractor={(item) => item._id}
        scrollEventThrottle={16}
        horizontal
        bounces={false}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ minimumViewTime: 300, viewAreaCoveragePercentThreshold: 10 }}
      />
      <View style={s.bottom}>
        <Pagination data={initialData} x={x} screenWidth={width} />
        <CustomButton flatListRef={flatListRef} flatListIndex={flatListIndex} dataLength={initialData.length} />
      </View>
    </Screen>
  );
};

export default InitialComponent;

const useStyles = makeStyles((colors) => ({
  slide: { flex: 1, alignItems: "center", justifyContent: "center", gap: 32, paddingHorizontal: 24 },
  copy: { alignSelf: "stretch" },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 30,
    lineHeight: 34,
    color: colors.ink,
    textAlign: "center",
    marginBottom: 10,
    ...displayText(30),
  },
  text: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: colors.inkMuted, textAlign: "center" },
  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
}));
