import React from "react";
import { LinearGradient } from "expo-linear-gradient";

export default function GradientBackground({ children }) {
  return (
    <LinearGradient
      colors={["#0F172A", "#14B8A6"]}
      style={{ flex: 1, padding: 20 }}
    >
      {children}
    </LinearGradient>
  );
}