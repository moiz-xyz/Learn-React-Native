import { Link } from "expo-router";
import React from "react";
import {  Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>This my routing component</Text>

      <Link href="/about" >
        {/* For routing ob button */}
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Go to about page via button</Text>
        </Pressable>
      </Link>
      {/* route via text */}
      <Link href={"/about"}>
        <Text> Go to About page via text </Text>
      </Link>

      <Link href={"/contact"}>
      this is contact page
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 30,
  },
  text: {
    backgroundColor: "black",
    color: "white",
    fontSize: 30,
  },
  button: {
    backgroundColor: "blue",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
