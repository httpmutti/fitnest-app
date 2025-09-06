import { Text, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import FigmaStyledCard from "../components/FigmaStyledCard";

const radius = 40;
const bmi = 20.1;
const angle = (bmi / 60) * 900;

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeArc(x, y, radius, startAngle, endAngle) {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return [
    `M ${x} ${y}`,
    `L ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

const BMIIndicator = () => {
  const arcPath = describeArc(radius, radius, radius, 0, angle);

  return (
    <FigmaStyledCard>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: "#fff",
              fontSize: 16,
              fontFamily: "Poppins-SemiBold",
            }}
          >
            BMI (Body Mass Index)
          </Text>
          <Text
            style={{ color: "#fff", fontFamily: "Poppins-Light", marginTop: 4 }}
          >
            You have a normal weight
          </Text>
        </View>

        <View
          style={{
            width: 100,
            height: 100,
            alignItems: "center",
            justifyContent: "center",
            marginTop: 10,
          }}
        >
          <Svg height={radius * 2} width={radius * 2}>
            <Circle cx={radius} cy={radius} r={radius} fill="white" />
            <Path d={arcPath} fill="#C58BF2" />
          </Svg>
          <Text
            style={{
              position: "absolute",
              color: "#fff",
              fontSize: 14,
              fontWeight: "600",
            }}
          >
            {bmi}
          </Text>
        </View>
      </View>
    </FigmaStyledCard>
  );
};

export default BMIIndicator;
