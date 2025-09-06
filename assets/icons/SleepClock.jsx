import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    width={20}
    height={20}
    fill="none"
    {...props}
  >
    <Path
      stroke="#7B6F72"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.708 10A7.708 7.708 0 0 1 10 17.71 7.708 7.708 0 0 1 2.292 10 7.708 7.708 0 0 1 10 2.292 7.708 7.708 0 0 1 17.708 10Z"
      clipRule="evenodd"
    />
    <Path
      stroke="#7B6F72"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m12.86 12.452-3.142-1.874V6.54"
    />
  </Svg>
)
export default SvgComponent
