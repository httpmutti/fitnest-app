import Svg, { Path, Rect } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    width={32}
    height={32}
    fill="none"
    {...props}
  >
    <Rect width={32} height={32} fill="#F7F8F8" rx={8} />
    <Path
      stroke="#1D1617"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.2}
      d="m20 12-8 8M12 12l8 8"
    />
  </Svg>
)
export default SvgComponent
