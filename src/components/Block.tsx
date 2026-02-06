import type { BlockRotate, BlockType } from "../@types";
import { blockPngs } from "../data/blocks";
import './style.css';

type BlockProps = {
    type: "EMPTY",
    rotate?: undefined,
    position?: undefined,
    rotateBlock?: undefined
} | {
    type: BlockType,
    rotate: BlockRotate,
    position: number,
    rotateBlock: (n: number) => void
}

const Block = ({ type, rotate, position, rotateBlock }: BlockProps) => {
    if (type === "EMPTY") {
        return (
            <div className='relative w-15 h-15 bg-pink-200'>
                <div className={` rotate-${rotate} w-full h-full`}>

                </div>
            </div>
        )
    }
    return (
        <div className='relative w-15 h-15 bg-pink-200' onClick={() => rotateBlock(position)}>
            <div className={` rotate-${rotate}`}>
                {blockPngs[type] && <img className="select-none" src={blockPngs[type]} />}
            </div>
        </div>
    );
}

export default Block;
