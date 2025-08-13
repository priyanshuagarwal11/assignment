import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import colors from "../styles/colors";

export default function BrandCard({ brand, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: brand.logo }} style={styles.logo} />
      <Text style={styles.name}>{brand.name}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {brand.description}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3
  },
  logo: {
    width: "100%",
    height: 120,
    borderRadius: 8,
    marginBottom: 10
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary
  },
  description: {
    fontSize: 14,
    color: colors.gray
  }
});