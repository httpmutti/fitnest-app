import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    width={375}
    height={418}
    fill="none"
    {...props}
  >
    <Path fill="url(#a)" d="M0 0h375v418H0V0Z" />
    <Defs>
      <LinearGradient
        id="a"
        x1={375}
        x2={-125.379}
        y1={418}
        y2={383.263}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#92A3FD" />
        <Stop offset={1} stopColor="#9DCEFF" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
