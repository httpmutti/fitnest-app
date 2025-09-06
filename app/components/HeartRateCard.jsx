import { LinearGradient } from "expo-linear-gradient";
import { Dimensions, Text, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

const dataPoints = [70, 75, 72, 78, 76, 80, 85, 78, 79, 76, 77, 74, 70, 74, 73];

const data = {
  labels: [],
  datasets: [
    {
      data: dataPoints,
      strokeWidth: 2,
    },
  ],
};

const chartConfig = {
  backgroundGradientFrom: "#E0ECFB",
  backgroundGradientTo: "#F5F5FF",
  color: (opacity = 1) => `rgba(89, 97, 249, ${opacity})`,
  strokeWidth: 2,
  propsForBackgroundLines: {
    stroke: "transparent",
  },
  fromZero: true,
  fillShadowGradient: "#5961F9",
  fillShadowGradientOpacity: 0.1,
  paddingLeft: 0, // this helps remove left padding
};

export default function HeartRateCard() {
  const chartHeight = 150;
  const chartWidth = screenWidth - 40;

  const lastIndex = dataPoints.length - 4;
  const lastValue = dataPoints[lastIndex];
  const maxValue = Math.max(...dataPoints);
  const minValue = Math.min(...dataPoints);

  const x = (chartWidth / (dataPoints.length - 1)) * lastIndex;

  const valueRange = maxValue - minValue || 1;
  const y = chartHeight - ((lastValue - minValue) / valueRange) * chartHeight;

  return (
    <View className="items-center w-full">
      <View className="p-4 rounded-2xl w-full max-w-md bg-white">
        <View className="relative mt-0">
          <View style={{ alignItems: "center" }}>
            <LineChart
              data={data}
              width={chartWidth}
              height={chartHeight}
              chartConfig={chartConfig}
              withDots={false}
              withInnerLines={false}
              withOuterLines={false}
              withVerticalLabels={false}
              withHorizontalLabels={false}
              style={{
                borderRadius: 20,
                paddingLeft: 0,
                paddingRight: 0,
                marginLeft: 0,
                marginRight: 0,
              }}
            />
          </View>

          <View
            style={{
              position: "absolute",
              left: x - 24,
              top: y - 20,
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: "white",
              borderWidth: 2,
              borderColor: "#D192E7",
            }}
          />

          <LinearGradient
            colors={["#C58BF2", "#EEA4CE"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              position: "absolute",
              left: x - 65,
              top: y - 50,
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 12,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "white",
                fontSize: 12,
                fontWeight: "500",
                fontFamily: "Poppins-light",
              }}
            >
              3mins ago
            </Text>

            {/* Triangle Pointer */}
            <View
              style={{
                position: "absolute",
                bottom: -6,
                left: "50%",
                marginLeft: -5,
                width: 10,
                height: 10,
                backgroundColor: "#C58BF2",
                transform: [{ rotate: "45deg" }],
                zIndex: -1,
              }}
            />
          </LinearGradient>

          <View className="absolute left-4 mt-5">
            <Text className="text-primary font-poppins-medium text-base">
              Heart Rate
            </Text>
            <Text className="text-tertiary font-poppins-semibold text-xl mt-1">
              {lastValue} BPM
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
