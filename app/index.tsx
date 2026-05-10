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
            Find Your Spot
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
        <ParkingCard name="Lot 61: Sunnyside & Illinois" spots={50} />
        <ParkingCard name="Lot 90: Rec Center" spots={340} />
        <ParkingCard name="Lot 50: JRP" spots={113} />
        <ParkingCard name="Lot 91: Spencer Museum of Art" spots={0} />
        <ParkingCard name="Lot 93: N. Stouffer Place" spots={0} />
        <ParkingCard name="Lot 117: E. Watkins Health Ctr." spots={0} />
        <ParkingCard name="Lot 125: Hoglund" spots={0} />
        <ParkingCard name="Lot 127: N. Downs Hall" spots={0} />
        <ParkingCard name="Lot 202: W. Housing Maintenance" spots={0} />
        <ParkingCard name="Lot 206: E. Nichols Hall" spots={0} />
        <ParkingCard name="Lot 214: Smissman & Bridwell Labs" spots={0} />
        <ParkingCard name="Lot 215: E. McCollum Labs" spots={0} />
        <ParkingCard name="Lot 218: Shenk Sports Complex" spots={0} />
        <ParkingCard name="Lot 219: Warehouse" spots={0} />
        <ParkingCard name="Lot 220: Vehicle Maintenance" spots={0} />
        <ParkingCard name="Lot 222: W. Youngberg Hall" spots={0} />
        <ParkingCard name="Lot 224: S. Higuchi Hall" spots={0} />
        <ParkingCard name="Lot 225: MRB" spots={0} />
        <ParkingCard name="Lot 226: Library Annex" spots={0} />
        <ParkingCard
          name="Lot 300A-D: Lied Center & Dole Institute"
          spots={0}
        />
        <ParkingCard name="Lot 302: Research Circle" spots={0} />
        <ParkingCard name="Lot 501: St. Andrews Facility" spots={0} />
        <ParkingCard name="Lot 504: St. Andrews Facility" spots={0} />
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
