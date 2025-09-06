import { Text, View } from "react-native";
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Rect,
  Stop,
  Text as SvgText,
} from "react-native-svg";

const dataBlue = [20, 60, 0, 80, 40, 70, 40];
const dataPurple = [10, 40, 20, 60, 30, 50, 80];

const height = 200;
const width = 360;
const padding = 20;
const rightPadding = 40;
const graphHeight = height - padding * 2;
const graphWidth = width - padding - rightPadding;

const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const percentages = ["100%", "80%", "60%", "40%", "20%", "0%"];
const activeIndex = 5;

const getPath = (data) => {
  const step = graphWidth / (data.length - 1);
  const points = data.map((d, i) => {
    const x = padding + i * step;
    const y = padding + graphHeight - (d / 100) * graphHeight;
    return { x, y };
  });

  let path = `M${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cx = (prev.x + curr.x) / 2;
    const cy = (prev.y + curr.y) / 2;
    path += ` Q${prev.x},${prev.y} ${cx},${cy}`;
  }
  path += ` T${points[points.length - 1].x},${points[points.length - 1].y}`;
  return path;
};

const WorkoutProgressGraph = ({ variant = "primary" }) => {
  const bluePath = getPath(dataBlue);
  const purplePath = getPath(dataPurple);

  const step = graphWidth / (dataBlue.length - 1);
  const activeX = padding + activeIndex * step;
  const activeY =
    padding + graphHeight - (dataBlue[activeIndex] / 100) * graphHeight;

  const highlightStartIndex = activeIndex - 1;
  const highlightEndIndex = activeIndex + 1;

  const highlightStartX = padding + highlightStartIndex * step;
  const highlightStartY =
    padding + graphHeight - (dataBlue[highlightStartIndex] / 100) * graphHeight;

  const highlightEndX = padding + highlightEndIndex * step;
  const highlightEndY =
    padding + graphHeight - (dataBlue[highlightEndIndex] / 100) * graphHeight;

  // Variant-based styles
  const isSecondary = variant === "secondary";
  const percentageTextGradient = isSecondary ? "#FFFFFF" : "#92A3FD";
  const percentageLabelFill = isSecondary ? "white" : "#7B6F72";
  const dayLabelActive = isSecondary ? "white" : "#92A3FD";
  const dayLabelInactive = isSecondary ? "#E5E7EB" : "#A1A1AA";
  const ringFill = isSecondary ? "#3B82F6" : "white";
  const ringStroke = isSecondary ? "white" : "url(#textGradient)";

  return (
    <View className="items-center mt-4">
      <Svg width={width} height={height}>
        <Defs>
          {/* Gradient for highlight area */}
          <LinearGradient id="highlight" x1="0" y1="0" x2="0" y2="1">
            <Stop
              offset="0%"
              stopColor={isSecondary ? "#ffffff" : "#92A3FD"}
              stopOpacity="0.15"
            />
            <Stop
              offset="100%"
              stopColor={isSecondary ? "#ffffff" : "#9DCEFF"}
              stopOpacity="0.05"
            />
          </LinearGradient>

          {/* Gradient for active percentage text */}
          <LinearGradient id="textGradient" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#92A3FD" />
            <Stop offset="100%" stopColor="#9DCEFF" />
          </LinearGradient>
        </Defs>

        {/* Percentage Labels */}
        {percentages.map((p, i) => {
          const y = padding + (i * graphHeight) / (percentages.length - 1);
          const isActive = i === 3;

          return (
            <SvgText
              key={i}
              x={width - rightPadding + 5}
              y={y}
              dy={4}
              fontSize="12"
              fontFamily={isActive ? "Poppins-SemiBold" : "Poppins-Regular"}
              textAnchor="start"
              alignmentBaseline="middle"
              fill={
                isActive
                  ? isSecondary
                    ? "white"
                    : "url(#textGradient)"
                  : percentageLabelFill
              }
            >
              {p}
            </SvgText>
          );
        })}

        {/* Grid lines */}
        {percentages.map((_, i) => {
          const y = padding + (i * graphHeight) / (percentages.length - 1);
          return (
            <Path
              key={i}
              d={`M${padding},${y} H${width - rightPadding}`}
              stroke="#eee"
            />
          );
        })}

        {/* Graph lines */}
        <Path d={bluePath} stroke="#DFE6FF" strokeWidth={2} fill="none" />
        <Path d={purplePath} stroke="#F3E0F6" strokeWidth={1} fill="none" />

        {/* Highlight area */}
        <Rect
          x={activeX - step / 2}
          y={padding}
          width={step}
          height={graphHeight}
          fill="url(#highlight)"
        />

        {/* Left ring on blue line */}
        <Circle
          cx={activeX - step / 2}
          cy={highlightStartY}
          r={4}
          fill={ringFill}
        />
        <Circle
          cx={activeX - step / 2}
          cy={highlightStartY}
          r={6}
          stroke={ringStroke}
          fill="white"
          strokeWidth={2.5}
        />

        {/* Right ring on blue line */}
        <Circle
          cx={activeX + step / 2}
          cy={highlightEndY}
          r={4}
          fill={ringFill}
        />
        <Circle
          cx={activeX + step / 2}
          cy={highlightEndY}
          r={6}
          stroke={ringStroke}
          fill="white"
          strokeWidth={2.5}
        />
      </Svg>

      {/* Day Labels */}
      <View
        className="flex-row justify-between w-full px-4 mt-2"
        style={{ paddingRight: rightPadding - 6 }}
      >
        {dayLabels.map((day, i) => (
          <Text
            key={i}
            style={{
              fontSize: 12,
              color: i === activeIndex ? dayLabelActive : dayLabelInactive,
              fontWeight: i === activeIndex ? "bold" : "normal",
            }}
          >
            {day}
          </Text>
        ))}
      </View>
    </View>
  );
};

export default WorkoutProgressGraph;
