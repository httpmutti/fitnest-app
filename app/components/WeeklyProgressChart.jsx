import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

const data = [
  { day: "Sun", value: 30 },
  { day: "Mon", value: 60 },
  { day: "Tue", value: 20 },
  { day: "Wed", value: 80 },
  { day: "Thu", value: 100 },
  { day: "Fri", value: 40 },
  { day: "Sat", value: 70 },
];

const MAX_HEIGHT = 120;

const WeeklyProgressChart = () => {
  return (
    <View style={styles.container}>
      {data.map((item, index) => {
        const barHeight = (item.value / 100) * MAX_HEIGHT;
        const isEven = index % 2 === 0;

        const gradientColors = isEven
          ? ["#92A3FD", "#9DCEFF"] 
          : ["#C58BF2", "#EEA4CE"]; 

        return (
          <View style={styles.barWrapper} key={index}>
            <View style={styles.barContainer}>
              <View style={styles.barBackground}>
                <LinearGradient
                  colors={gradientColors}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 0, y: 0 }}
                  style={[
                    styles.barFill,
                    {
                      height: barHeight,
                      borderTopLeftRadius: 20,
                      borderTopRightRadius: 20,
                    },
                  ]}
                />
              </View>
            </View>
            <Text style={styles.label}>{item.day}</Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    margin: 20,
  },
  barWrapper: {
    alignItems: "center",
  },
  barContainer: {
    height: MAX_HEIGHT,
    width: 20,
    justifyContent: "flex-end",
  },
  barBackground: {
    height: "100%",
    width: "100%",
    backgroundColor: "#F7F8F8",
    borderRadius: 20,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  barFill: {
    width: "100%",
  },
  label: {
    marginTop: 8,
    fontSize: 12,
    color: "#7B6F72",
    fontFamily: "Poppins-Regular",
  },
});

export default WeeklyProgressChart;
