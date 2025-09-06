// components/GradientButton.js
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

const GradientButton = ({ title, onPress, style, textStyle, variant = "primary" }) => {
  const isSecondary = variant === "secondary";

  const gradientColors = isSecondary
    ? ["#92A3FD", "#9DCEFF"]
    : ["#C58BF2", "#EEA4CE"];

  const borderRadius = isSecondary ? 15 : 20;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[{ borderRadius, overflow: "hidden", width: 120, height: 40 }, style]}
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 0 }}
        style={{ flex: 1, justifyContent: "center", alignItems: "center", borderRadius }}
      >
        <Text style={[styles.text, textStyle]}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  text: {
    color: "#fff",
    fontFamily: "Poppins-SemiBold",
  },
});

export default GradientButton;
