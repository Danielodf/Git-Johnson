import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A8D5A2", dark: "#2D5A27" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">About Me</ThemedText>
      </ThemedView>

      <View style={styles.container}>
        <View style={styles.badge}>
          <ThemedText style={styles.badgeLabel}>Name</ThemedText>
          <ThemedText style={styles.badgeValue}>Johnson Daniel</ThemedText>
        </View>
        <View style={styles.badge}>
          <ThemedText style={styles.badgeLabel}>Matric No</ThemedText>
          <ThemedText style={styles.badgeValue}>RUN/IFT/22/13188</ThemedText>
        </View>
        <View style={styles.badge}>
          <ThemedText style={styles.badgeLabel}>Department</ThemedText>
          <ThemedText style={styles.badgeValue}>
            Information Technology
          </ThemedText>
        </View>
        <View style={styles.badge}>
          <ThemedText style={styles.badgeLabel}>Course</ThemedText>
          <ThemedText style={styles.badgeValue}>React Native</ThemedText>
        </View>
        <View style={styles.badge}>
          <ThemedText style={styles.badgeLabel}>Course Code</ThemedText>
          <ThemedText style={styles.badgeValue}>GIT 404</ThemedText>
        </View>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  container: {
    gap: 10,
  },
  badge: {
    backgroundColor: "#A8D5A2",
    borderRadius: 10,
    padding: 12,
  },
  badgeLabel: {
    fontSize: 12,
    color: "#2D5A27",
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: 2,
  },
  badgeValue: {
    fontSize: 16,
    color: "#1a1a1a",
    fontWeight: "500",
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
