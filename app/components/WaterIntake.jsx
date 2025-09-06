import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

const waterData = [
  { time: "6am - 8am", amount: 600 },
  { time: "9am - 11am", amount: 500 },
  { time: "11am - 2pm", amount: 1000 },
  { time: "2pm - 4pm", amount: 700 },
  { time: "4pm - now", amount: 900 },
];

const totalLiters = 4 * 1000; 
const consumed = waterData.reduce((sum, entry) => sum + entry.amount, 0);
const progressHeight = (consumed / totalLiters) * 100;

const WaterIntakeTracker = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Progress bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBarBackground}>
            <LinearGradient
              colors={["#C58BF2", "#B4C0FE"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={[styles.progressBarFill, { height: `${progressHeight}%` }]}
            />
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title}>Water Intake</Text>
          <MaskedView maskElement={<Text style={styles.liters}>4 Liters</Text>}>
            <LinearGradient
              colors={["#92A3FD", "#9DCEFF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ height: 30 }}
            />
          </MaskedView>
          <Text style={styles.subtitle}>Real time updates</Text>

          <View style={styles.timeline}>
            {waterData.map((entry, index) => (
              <View key={index} style={styles.timelineItem}>
                {/* Dot with gradient */}
                <LinearGradient
                  colors={["#C58BF2", "#EEA4CE"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={styles.dot}
                />

                {/* Dotted line with gradient */}
                <LinearGradient
                  colors={["#C58BF2", "#EEA4CE"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={styles.dottedLine}
                />

                {/* Text block */}
                <View style={styles.textBlock}>
                  <Text style={styles.time}>{entry.time}</Text>
                  {/* Gradient text for amount */}
                  <MaskedView
                    maskElement={
                      <Text style={styles.amount}>{entry.amount}ml</Text>
                    }
                  >
                    <LinearGradient
                      colors={["#C58BF2", "#EEA4CE"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={{ height: 20 }}
                    />
                  </MaskedView>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};

export default WaterIntakeTracker;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "start",
    alignItems: "left",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 25,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
    width: 180,
    height: 380,
  },
  progressContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingRight: 10,
    bottom: 0
  },
  progressBarBackground: {
    width: 18,
    height: 340,
    borderRadius: 10,
    backgroundColor: "#EDEDED",
    overflow: "hidden",
  },
  progressBarFill: {
    backgroundColor: "#B083F9",
    position: "absolute",
    bottom: 0,
    width: "100%",
    borderRadius: 0,
  },
  content: {
    flex: 1,
    paddingLeft: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#444",
    fontFamily: "Poppins-Medium",
  },
  liters: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
    fontFamily: "Poppins-SemiBold",
  },
  subtitle: {
    fontSize: 11,
    color: "#7B6F72",
    marginBottom: 20,
    fontFamily: "Poppins-Regular",
  },
  timeline: {
    flexDirection: "column",
  },
  timelineItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
    position: "relative",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    bottom: 10,
    marginRight: 6,
  },
  dottedLine: {
    width: 1,
    height: 15,
    borderStyle: "dotted",
    borderWidth: 1,
    borderColor: "#EBCAF1",
    position: "absolute",
    left: 3,
    top: 5,
    zIndex: -1,
  },
  textBlock: {
    marginLeft: 10,
    bottom: 14,
  },
  time: {
    fontSize: 12,
    color: "#7B6F72",
    fontFamily: "Poppins-Regular",
  },
  amount: {
    fontSize: 12,
    fontWeight: "600",
    color: "#B083F9",
    fontFamily: "Poppins-Medium",
  },
});
