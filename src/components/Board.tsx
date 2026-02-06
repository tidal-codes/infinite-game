import type { ProccessedBlock } from "../@types";
import Block from "./Block";

const Board = ({ data, rotateBlock }: { data: (ProccessedBlock | null)[], rotateBlock: (n: number) => void }) => {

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
                    color={block.color}
                    rotateBlock={rotateBlock}
                />
            })}
        </div>
    );
}

export default Board;
