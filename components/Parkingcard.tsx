import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet } from "react-native";

type ParkingCardProps = {
  name: string;
  spots: number;
};
export default function ParkingCard({ name, spots }: ParkingCardProps) {
  return (
    <ThemedView style={styles.card}>
      <ThemedText type="subtitle">{name}</ThemedText>

      <ThemedText>Available Spots:{spots}</ThemedText>
    </ThemedView>
  );
}
const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    marginTop: 12,
    backgroundColor: "#A9A9A9",
  },
});
