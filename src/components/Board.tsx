import type { Block as BlockType } from "../@types";
import Block from "./Block";

const Board = ({ data, rotateBlock }: { data: BlockType[], rotateBlock: (n: number) => void }) => {
    console.log("DATA" , data)
    return (
        <div className="grid grid-cols-6 border">
            {data.map((block, i) => {
                return <Block key={i}
                    type={block.type}
                    rotate={block.rotate}
                    position={block.position}
                    index={block.index}
                    rotateBlock={rotateBlock}
                />
            })}
        </div>
    );
}

export default Board;
