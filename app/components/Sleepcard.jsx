import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import Waves from "../../assets/images/Waves";

const SleepCard = () => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Sleep</Text>

      <MaskedView
        maskElement={<Text style={styles.duration}>8h 20m</Text>}
      >
        <LinearGradient
          colors={["#8EB3F5", "#C58BF2"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ height: 24 }}
        />
      </MaskedView>

      <View style={styles.waveContainer}>
        <Waves />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 18,
    width: 160,
    height: 180,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
    marginLeft: 18,
  },
  title: {
    fontSize: 16,
    fontFamily: "Poppins-Medium",
    fontWeight: "600",
    color: "#000",
  },
  duration: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    color: "black",
  },
  waveContainer: {
    position: "absolute",
    bottom: 10,
    left: 0,
    right: 0,
    alignItems: "center",
  },
});

export default SleepCard;
