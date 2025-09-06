import { Text, View } from "react-native";
import ProgressComparison from "./components/ProgressComparison";
import WorkoutProgressGraph from "./components/WorkoutProgressGraph";

const StatisticComponent = () => (
  <View style={{ marginTop: 0, alignItems: "center" }}>
    <View style={{ marginVertical: 24 }}>
      <WorkoutProgressGraph />
    </View>
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 32,
        marginBottom: 16,
        width: "100%",
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#6b7280" }}>
        May
      </Text>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#6b7280" }}>
        June
      </Text>
    </View>

    <ProgressComparison label="Lose Weight" mayPercent={33} junePercent={67} />
    <ProgressComparison
      label="Height Increase"
      mayPercent={88}
      junePercent={12}
    />
    <ProgressComparison
      label="Muscle Mass Increase"
      mayPercent={57}
      junePercent={43}
    />
    <ProgressComparison label="Abs" mayPercent={89} junePercent={11} />
  </View>
);

export default StatisticComponent;
