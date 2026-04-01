import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  useEffect(() => {
    // minimal reproduction - doesn't matter what this does, is just needs
    // to reference the expo-notifications library
    try {
      Notifications.setBadgeCountAsync(1);
    } catch (err) {}
  }, []);
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
