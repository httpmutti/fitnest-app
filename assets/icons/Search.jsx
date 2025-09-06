import Svg, {
    Circle,
    Defs,
    G,
    LinearGradient,
    Path,
    Stop,
} from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={104}
    height={104}
    fill="none"
    {...props}
  >
    <G filter="url(#a)">
      <Circle cx={52} cy={42} r={30} fill="url(#b)" />
    </G>
    <Circle
      cx={51.806}
      cy={41.805}
      r={7.49}
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
    />
    <Path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m57.015 47.404 2.937 2.93"
    />
    <Defs>
      <LinearGradient
        id="b"
        x1={82}
        x2={2.032}
        y1={72}
        y2={65.812}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#92A3FD" />
        <Stop offset={1} stopColor="#9DCEFF" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
