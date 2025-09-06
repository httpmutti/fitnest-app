import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { WorkoutButton } from "../../constants";
import SwitchButton from "../components/SwitchButton";

const WorkoutCards = ({
  Icon,
  title,
  calories,
  duration,
  progress,
  className,
  onPress = () => {},
  selected = false,
  variant = "primary",
}) => {
  const isPrimary = variant === "primary";
  const [switchValue, setSwitchValue] = useState(false);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.card,
        {
          shadowOpacity: selected || !isPrimary ? 0.1 : 0.0,
          shadowRadius: selected || !isPrimary ? 8 : 4,
          elevation: selected || !isPrimary ? 8 : 2,
          marginVertical: 10, 
        },
      ]}
    >
      <View style={styles.row}>
        {/* Icon Avatar */}
        <View style={styles.iconWrapper}>
          <Icon width={52} height={52} />
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subTitle}>{calories} | {duration}</Text>

          {/* Progress bar (only in primary) */}
          {isPrimary && (
            <View style={styles.progressBackground}>
              <MaskedView
                style={{ flex: 1 }}
                maskElement={
                  <View
                    style={[
                      styles.progressMask,
                      { width: `${progress}%` },
                    ]}
                  />
                }
              >
                <LinearGradient
                  colors={["#C58BF2", "#92A3FD"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{ flex: 1 }}
                />
              </MaskedView>
            </View>
          )}
        </View>

        {/* Right-side element */}
        <View style={styles.rightControl}>
          {isPrimary ? (
            <WorkoutButton />
          ) : (
            <SwitchButton value={switchValue} onToggle={setSwitchValue} />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    flex: 1,
    marginLeft: 8,
  },
  title: {
    fontSize: 14,
    fontFamily: "Poppins-Medium",
    color: "#4B5563",
  },
  subTitle: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#9CA3AF",
  },
  progressBackground: {
    width: "100%",
    backgroundColor: "#E5E7EB",
    height: 8,
    borderRadius: 999,
    marginTop: 8,
    overflow: "hidden",
  },
  progressMask: {
    height: 8,
    backgroundColor: "#000",
    borderRadius: 999,
  },
  rightControl: {
    justifyContent: "center",
    alignItems: "center",
  },
});

export default WorkoutCards;
