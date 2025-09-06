import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { workoutIcons } from "../../constants"; // Your image component

const WorkoutCardHorizontal = ({
  title = "Fullbody Workout",
  exercises = "11 Exercises",
  duration = "32mins",
  onPress = () => {},
  Illustration = workoutIcons.fullBody,
}) => {
  return (
    <LinearGradient
      colors={["#E9EDFF", "#EBF3FF"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.card}
    >
      <View style={styles.leftContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>
          {exercises} | {duration}
        </Text>

        {/* Custom Button */}
        <TouchableOpacity onPress={onPress} activeOpacity={0.95}>
          <LinearGradient
            colors={["#fff", "#fff"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <MaskedView
              maskElement={
                <Text
                  style={[
                    styles.buttonText,
                    { backgroundColor: "transparent" },
                  ]}
                >
                  View more
                </Text>
              }
            >
              <LinearGradient
                colors={["#92A3FD", "#9DCEFF"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={[styles.buttonText, { opacity: 0.15 }]}>
                  View more
                </Text>
              </LinearGradient>
            </MaskedView>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <View style={styles.illustrationWrapper}>
        <Illustration width={72} height={100} />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  leftContainer: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    color: "#000",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: "#7B6F72",
    marginBottom: 12,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  buttonText: {
    fontSize: 14,
    color: "#92A3FD",
    fontFamily: "Poppins-SemiBold",
  },
  rightContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  illustrationWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#F5F6F8",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden", // make sure content doesn't overflow
  },
});

export default WorkoutCardHorizontal;
