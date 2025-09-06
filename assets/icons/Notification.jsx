import Svg, { Circle, Defs, G, Mask, Path, Rect } from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={110}
    height={120}
    fill="none"
    {...props}
  >
    <G filter="url(#a)">
      <Rect width={40} height={40} x={40} y={30} fill="#F7F8F8" rx={8} />
    </G>
    <Mask
      id="b"
      width={15}
      height={14}
      x={53}
      y={41}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "luminance",
      }}
    >
      <Path
        fill="#F7F8F8"
        fillRule="evenodd"
        d="M53.25 41.75h13.873v13.011H53.25V41.75Z"
        clipRule="evenodd"
      />
    </Mask>
    <G mask="url(#b)">
      <Path
        fill="#1D1617"
        fillRule="evenodd"
        d="M60.185 42.875c-2.621 0-4.448 2.053-4.448 3.896 0 1.56-.433 2.28-.815 2.916-.307.511-.55.915-.55 1.791.126 1.415 1.06 2.158 5.813 2.158 4.727 0 5.69-.776 5.815-2.207-.002-.828-.245-1.231-.551-1.742-.383-.636-.816-1.356-.816-2.916 0-1.843-1.826-3.896-4.448-3.896Zm0 11.886c-3.507 0-6.676-.248-6.935-3.235-.002-1.236.375-1.864.708-2.418.337-.56.654-1.09.654-2.337 0-2.425 2.24-5.021 5.573-5.021 3.334 0 5.573 2.596 5.573 5.021 0 1.248.318 1.776.654 2.337.334.554.71 1.182.71 2.37-.261 3.035-3.43 3.283-6.937 3.283Z"
        clipRule="evenodd"
      />
    </G>
    <Path
      fill="#1D1617"
      fillRule="evenodd"
      d="M60.149 57.875h-.002c-.84 0-1.636-.371-2.24-1.044a.561.561 0 1 1 .836-.752c.389.433.887.671 1.405.671.52 0 1.021-.238 1.41-.671a.563.563 0 0 1 .837.753c-.606.672-1.403 1.043-2.246 1.043Z"
      clipRule="evenodd"
    />
    <Circle cx={63.5} cy={43.5} r={2.5} fill="#F7F8F8" />
    <Circle cx={63.5} cy={43.5} r={1.5} fill="red" />
    <Defs></Defs>
  </Svg>
)
export default SvgComponent
