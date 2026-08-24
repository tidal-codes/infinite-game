import { memo } from "react";
import { randomHarmonizedColor } from "../utils/colors";
import BlockWrapper from "./BlockWrapper";

export default memo(function EmptyBlock() {
  const color = randomHarmonizedColor();
  return (
    <BlockWrapper>
      <div
        style={{ backgroundColor: color }}
        className="w-15 h-15 bg-transparent"
      />
    </BlockWrapper>
  );
});
