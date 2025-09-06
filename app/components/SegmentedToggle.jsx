import { LinearGradient } from "expo-linear-gradient";
import { Text, TouchableOpacity, View } from "react-native";

const SegmentedToggle = ({ selected, setSelected }) => {
  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: "#f8f8f8",
        borderRadius: 50,
        padding: 10,
      }}
    >
      <TouchableOpacity
        onPress={() => setSelected("photo")}
        style={{
          flex: 1,
          borderRadius: 50,
          overflow: "hidden",
        }}
      >
        {selected === "photo" ? (
          <LinearGradient
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 0 }}
            colors={["#92A3FD", "#9DCEFF"]}
            style={{
              paddingVertical: 14,
              paddingHorizontal: 20,
              borderRadius: 50,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "600" }}>Photo</Text>
          </LinearGradient>
        ) : (
          <View
            style={{
              paddingVertical: 10,
              borderRadius: 50,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#b0b0b0", fontWeight: "500" }}>Photo</Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setSelected("statistic")}
        style={{
          flex: 1,
          borderRadius: 50,
          overflow: "hidden",
        }}
      >
        {selected === "statistic" ? (
          <LinearGradient
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 0 }}
            colors={["#92A3FD", "#9DCEFF"]}
            style={{
              paddingVertical: 14,
              paddingHorizontal: 20,
              borderRadius: 50,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "600" }}>Statistic</Text>
          </LinearGradient>
        ) : (
          <View
            style={{
              paddingVertical: 10,
              borderRadius: 50,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#b0b0b0", fontWeight: "500" }}>
              Statistic
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default SegmentedToggle;
