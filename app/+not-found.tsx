import { Link, Stack } from "expo-router";
import { View } from "react-native";

import { AppText } from "@/components/ui";
import { makeStyles, spacing } from "@/theme";

export default function NotFoundScreen() {
  const styles = useStyles();
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <View style={styles.container}>
        <AppText variant="title">This screen does not exist.</AppText>
        <Link href="/" style={styles.link}>
          <AppText color="accent">Go to home screen!</AppText>
        </Link>
      </View>
    </>
  );
}

const useStyles = makeStyles((colors) => ({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    backgroundColor: colors.bg,
  },
  link: { marginTop: spacing.lg, paddingVertical: spacing.lg },
}));
