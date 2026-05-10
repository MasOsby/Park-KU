import { useState } from "react";
import {
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import ParkingCard from "@/components/Parkingcard";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

function useTopInset() {
  const insets = useSafeAreaInsets();
  if (insets.top > 0) {
    return insets.top;
  }
  return Platform.select({
    ios: 56,
    android: StatusBar.currentHeight ?? 24,
    default: 12,
  });
}

export default function HomeScreen() {
  const [query, setQuery] = useState("");
  const colorScheme = useColorScheme() ?? "light";
  const palette = Colors[colorScheme];
  const topInset = useTopInset();

  const inputMuted = colorScheme === "dark" ? "#1F2123" : "#F3F4F6";
  const inputBorder = colorScheme === "dark" ? "#3A3D40" : "#E2E8F0";

  return (
    <ThemedView style={[styles.shell, { paddingTop: topInset }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            PARK-KU
          </ThemedText>
        </ThemedView>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search…"
          placeholderTextColor={palette.icon}
          selectionColor={palette.tint}
          returnKeyType="search"
          style={[
            styles.searchBar,
            {
              color: palette.text,
              backgroundColor: inputMuted,
              borderColor: inputBorder,
            },
          ]}
        />
        <ParkingCard name="KU Lot 91" spots={50} />
        <ParkingCard name="KU Lot 90" spots={100} />
        <ParkingCard name="KU Lot 40" spots={10} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  header: {
    paddingTop: 8,
    paddingBottom: 20,
    alignItems: "center",
  },
  title: {
    letterSpacing: 3,
  },
  searchBar: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 16,
  },
});
