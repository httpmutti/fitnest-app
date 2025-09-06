import { LinearGradient } from "expo-linear-gradient";
import { Dimensions, StyleSheet, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import GradientButton from "./GradientButton";

const { width } = Dimensions.get("window");

const FigmaStyledCard = ({ children }) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#92A3FD", "#9DCEFF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Background Circles */}
        <View style={styles.backgroundSvg}>
          <Svg height="100%" width="100%">
            <Circle cx="88%" cy="90%" r="35" fill="white" opacity={0.15} />
            <Circle cx="10%" cy="100%" r="30" fill="white" opacity={0.15} />
            <Circle cx="50%" cy="30%" r="5" fill="white" opacity={0.2} />
            <Circle cx="60%" cy="50%" r="5" fill="white" opacity={0.2} />
            <Circle cx="40%" cy="60%" r="5" fill="white" opacity={0.2} />
            <Circle cx="20%" cy="30%" r="5" fill="white" opacity={0.2} />
          </Svg>
        </View>

        {/* Foreground content */}
        <View style={styles.contentWrapper}>{children}</View>
        {/* Reusable Button */}
        <GradientButton
          title="View More"
          onPress={() => console.log("View More pressed")}
          style={styles.buttonPosition}
        />
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: "center",
  },
  card: {
    width: width * 0.9,
    height: 160,
    borderRadius: 24,
    overflow: "hidden",
    position: "relative",
    justifyContent: "center",
  },
  backgroundSvg: {
    ...StyleSheet.absoluteFillObject,
    zIndex: -1,
  },
  contentWrapper: {
    zIndex: 1,
    paddingHorizontal: 20,
  },
    buttonPosition: {
        bottom: 16,
        left: 10,
        width: 120,
        height: 40,
    },
});

export default FigmaStyledCard;
