import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient,
  Mask,
  Rect,
  Stop,
} from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const SvgComponent = (props) => (
  <Svg
    width={500}
    height={190}
    fill="none"
    {...props}
  >
    <G filter="url(#a)">
      <Rect width={315} height={146} x={22} y={12} fill="url(#b)" rx={22} />
    </G>
    <Mask
      id="d"
      width={315}
      height={146}
      x={22}
      y={12}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "alpha",
      }}
    >
      <Rect width={315} height={146} x={22} y={12} fill="url(#c)" rx={22} />
    </Mask>
    <G fill="#fff" mask="url(#d)">
      <Circle cx={322} cy={135} r={25} opacity={0.2} />
      <Circle cx={28} cy={151} r={25} opacity={0.2} />
      <Circle cx={193} cy={38} r={4} opacity={0.2} />
      <Circle cx={158} cy={122} r={4} opacity={0.2} />
      <Circle cx={135} cy={28} r={4} opacity={0.2} />
      <Circle cx={201} cy={143} r={4} opacity={0.2} />
    </G>
    <Defs>
      <LinearGradient
        id="b"
        x1={337}
        x2={-73.891}
        y1={158}
        y2={89.401}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#92A3FD" />
        <Stop offset={1} stopColor="#9DCEFF" />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={337}
        x2={-73.891}
        y1={158}
        y2={89.401}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#92A3FD" />
        <Stop offset={1} stopColor="#9DCEFF" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
