import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../../theme";

export default function BlueHeader({
  title = "DigiLocker",
  subtitle = "",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      {subtitle !== "" && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary,
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    color: "#f0f0f0",
    fontSize: 14,
    marginTop: 4,
  },
});
