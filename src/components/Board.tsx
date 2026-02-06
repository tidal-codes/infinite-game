import type { Block as BlockType } from "../@types";
import Block from "./Block";

const Board = ({ data, rotateBlock }: { data: (BlockType | null)[], rotateBlock: (n: number) => void }) => {
    return (
        <div className="grid grid-cols-6">
            {data.map((block, i) => {
                if (!block) return (
                    <Block
                        key={i}
                        type="EMPTY"
                    />
                )
                return <Block key={i}
                    type={block.type}
                    rotate={block.rotate}
                    position={block.position}
                    rotateBlock={rotateBlock}
                />
            })}
        </div>
    );
}

export default Board;
