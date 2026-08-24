import type { ProccessedBlock } from "../@types";
import Block from "./Block";
import EmptyBlock from "./EmptyBlock";

interface Props {
  blocks: Map<number, ProccessedBlock>;
  onRotate: (position: number) => void;
}

const Board = ({ blocks, onRotate }: Props) => {

  return (
    <div className="grid grid-cols-6">
      {Array.from({ length: 36 }).map((_, i) => {
        const block = blocks.get(i);
        if (!block) {
          return <EmptyBlock key={i} />;
        }
        return <Block key={block.id} block={block} onRotate={onRotate} />;
      })}
    </div>
  );
};

export default Board;
