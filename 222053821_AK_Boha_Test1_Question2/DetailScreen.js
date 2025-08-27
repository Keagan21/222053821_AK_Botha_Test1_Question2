import React, { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator } from "react-native";

export default function DetailScreen({ route }) {
  const { id } = route.params;
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Error fetching product detail:", err));
  }, [id]);

  if (!product) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="blue" />
        <Text>Loading details...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.image }} style={styles.img} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.desc}>{product.description}</Text>
      <Text style={styles.price}>R{product.price}</Text>
      <Text style={styles.category}>Category: {product.category}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  container: { padding: 20, alignItems: "center" },
  img: { width: 200, height: 200, resizeMode: "contain", marginBottom: 20 },
  title: { fontSize: 18, fontFamily:"arial",fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  desc: { fontSize: 14, textAlign: "center", marginBottom: 15 },
  price: { fontSize: 16, color: "black", fontWeight: "bold", marginBottom: 10 },
  category: { fontSize: 14, color: "black" },
});
