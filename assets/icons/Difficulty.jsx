import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    width={22}
    height={22}
    fill="none"
    {...props}
  >
    <Path
      stroke="#7B6F72"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.2}
      d="M15.436 18.484V6M19.174 14.73l-3.738 3.755-3.738-3.755M6.335 3.514v12.483M2.597 7.268l3.738-3.755 3.738 3.755"
    />
  </Svg>
)
export default SvgComponent
