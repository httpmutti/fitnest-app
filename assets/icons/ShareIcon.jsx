import Svg, { Path, Rect } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={32}
    fill="none"
    {...props}
  >
    <Rect width={32} height={32} fill="#F7F8F8" rx={8} />
    <Path
      fill="#1D1617"
      d="M11.333 18.334a2.333 2.333 0 1 0 0-4.667 2.333 2.333 0 0 0 0 4.667ZM20.667 23a2.333 2.333 0 1 0 0-4.667 2.333 2.333 0 0 0 0 4.667Z"
    />
    <Path
      stroke="#1D1617"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.2}
      d="m13.418 17.042 5.149 2.574"
    />
    <Path
      fill="#1D1617"
      d="M20.667 13.667a2.333 2.333 0 1 0 0-4.667 2.333 2.333 0 0 0 0 4.667Z"
    />
    <Path
      stroke="#1D1617"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.2}
      d="m13.418 14.958 5.149-2.574"
    />
  </Svg>
)
export default SvgComponent
