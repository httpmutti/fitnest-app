import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="none"
    {...props}
  >
    <Path
      stroke="#7B6F72"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.2}
      d="M2.32 7.053h13.367M12.332 9.982h.006M9.003 9.982h.007M5.668 9.982h.007M12.332 12.897h.006M9.003 12.897h.007M5.668 12.897h.007M12.033 1.5v2.468M5.974 1.5v2.468"
    />
    <Path
      stroke="#7B6F72"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.2}
      d="M12.179 2.685h-6.35c-2.203 0-3.579 1.227-3.579 3.482v6.787c0 2.29 1.376 3.546 3.578 3.546h6.344c2.21 0 3.578-1.234 3.578-3.49V6.168c.007-2.255-1.362-3.482-3.571-3.482Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
