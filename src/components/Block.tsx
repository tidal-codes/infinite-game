import { memo, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { ProccessedBlock } from "../@types";
import { CShape, IShape, JShape, VShape } from "../assets/shapes";
import BlockWrapper from "./BlockWrapper";
import Bubble from "./Bubble";
import { useGameState } from "./GameStateProvider";

interface props {
  block: ProccessedBlock;
  onRotate: (position: number) => void;
}

const Block = ({ block, onRotate }: props) => {
  const { color, position, rotate, type } = block;
  const { win } = useGameState();

  const [angle, setAngle] = useState(rotate * 90);
  const prevRotateRef = useRef(rotate);

  useEffect(() => {
    const prev = prevRotateRef.current;
    if (prev === rotate) return;

    const diff = (rotate - prev + 4) % 4;
    setAngle((prevAngle) => prevAngle + (diff === 3 ? -90 : diff * 90));
    prevRotateRef.current = rotate;
  }, [rotate]);

  function getShape() {
    switch (type) {
      case "C":
        return <CShape color={color} />;
      case "I":
        return <IShape color={color} />;
      case "J":
        return <JShape color={color} />;
      case "V":
        return <VShape color={color} />;
    }
  }

  return (
    <BlockWrapper>
      <div
        className="relative w-15 h-15 bg-transparent"
        onClick={() => {
          !win && onRotate(position);
        }}
      >
        <motion.div
          animate={{ rotate: angle }}
          transition={{ type: "tween", duration: 0.2, ease: "easeInOut" }}
        >
          {getShape()}
        </motion.div>
        {type === "C" && <Bubble win={win} />}
      </div>
    </BlockWrapper>
  );
};

export default memo(Block);
