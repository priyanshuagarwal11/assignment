import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import GradientBackground from "../components/GradientBackground";
import colors from "../styles/colors";

export default function BrandDetailsScreen({ route }) {
  const { brand } = route.params;

  return (
    <GradientBackground>
      <View style={styles.container}>
        <Image source={{ uri: brand.logo }} style={styles.logo} />
        <Text style={styles.name}>{brand.name}</Text>
        <Text style={styles.description}>{brand.description}</Text>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
  logo: { width: 200, height: 200, borderRadius: 12, marginBottom: 20 },
  name: { fontSize: 24, fontWeight: "bold", color: colors.white },
  description: {
    fontSize: 16,
    color: colors.white,
    textAlign: "center",
    paddingHorizontal: 20
  }
});