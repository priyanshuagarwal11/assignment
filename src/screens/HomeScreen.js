import React, { useEffect, useState } from "react";
import { ScrollView, ActivityIndicator } from "react-native";
import GradientBackground from "../components/GradientBackground";
import BrandCard from "../components/BrandCard";
import { getBrands } from "../services/api";
import colors from "../styles/colors";

export default function HomeScreen({ navigation }) {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const data = await getBrands();
      setBrands(data);
      setLoading(false);
    }
    fetchData();
  }, []);

  return (
    <GradientBackground>
      {loading ? (
        <ActivityIndicator size="large" color={colors.white} />
      ) : (
        <ScrollView>
          {brands.map((brand) => (
            <BrandCard
              key={brand.id}
              brand={brand}
              onPress={() => navigation.navigate("BrandDetails", { brand })}
            />
          ))}
        </ScrollView>
      )}
    </GradientBackground>
  );
}