import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Button({
  title,
  onPress,
  isLoading = false,
  disabled = false,
  variant = "primary",
  iconLeft = null,
  iconRight = null,
  className = "",
  textClassName = "",
}) {
  const isDisabled = disabled || isLoading;

  if (variant === "primary") {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        disabled={isDisabled}
        className={`rounded-full ${isDisabled ? "opacity-50" : ""}`}
      >
        <LinearGradient
          colors={["#92A3FD", "#9DCEFF"]}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 0 }}
          style={[styles.fullRounded, styles.primaryShadow]}
        >
          <View
            className={`flex-row items-center justify-center px-6 py-6 ${className}`}
            style={styles.fullRounded}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                {iconLeft && <View className="mr-2">{iconLeft}</View>}
                <Text
                  className={`text-base font-poppins-bold text-white ${textClassName}`}
                >
                  {title}
                </Text>
                {iconRight && <View className="ml-2">{iconRight}</View>}
              </>
            )}
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  // Secondary variant with gradient text
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      disabled={isDisabled}
      className={`rounded-full ${className}`}
    >
      <View
        className={`flex-row items-center justify-center px-6 py-6 bg-white ${
          isDisabled ? "opacity-50" : ""
        }`}
        style={styles.fullRounded}
      >
        {isLoading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <>
            {iconLeft && <View className="mr-2">{iconLeft}</View>}

            {/* Gradient Text using MaskedView */}
            <MaskedView
              maskElement={
                <Text
                  className={`text-base font-poppins-bold ${textClassName}`}
                  style={{ backgroundColor: "transparent" }}
                >
                  {title}
                </Text>
              }
            >
              <LinearGradient
                colors={["#92A3FD", "#9DCEFF"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text
                  className={`text-base font-poppins-bold ${textClassName}`}
                  style={{ opacity: 0 }}
                >
                  {title}
                </Text>
              </LinearGradient>
            </MaskedView>

            {iconRight && <View className="ml-2">{iconRight}</View>}
          </>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fullRounded: {
    borderRadius: 999,
  },
  primaryShadow: {
  shadowColor: "#92A3FD",
  shadowOffset: {
    width: 0,
    height: 4,
  },
  shadowOpacity: 0.3,
  shadowRadius: 6,
  elevation: 5, 
},
});
