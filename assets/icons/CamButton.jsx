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
    <Path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M54.533 35.376c.842.335 1.1 1.502 1.444 1.877.344.375.836.502 1.109.502a2.622 2.622 0 0 1 2.622 2.622v4.83a3.517 3.517 0 0 1-3.516 3.516h-8.384a3.517 3.517 0 0 1-3.516-3.517v-4.829a2.622 2.622 0 0 1 2.622-2.622c.272 0 .764-.127 1.11-.502.344-.375.6-1.542 1.442-1.877.842-.335 4.226-.335 5.067 0Z"
      clipRule="evenodd"
    />
    <Path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M56.58 39.917h.007"
    />
    <Path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M54.649 42.94a2.649 2.649 0 1 0-5.298 0 2.649 2.649 0 0 0 5.298 0Z"
      clipRule="evenodd"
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
        <Stop stopColor="#C58BF2" />
        <Stop offset={1} stopColor="#EEA4CE" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
