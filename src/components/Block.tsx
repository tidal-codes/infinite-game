import type { Block } from "../@types";
import { blockPngs } from "../data/blocks";
import './style.css';

const Block = ({ num, index, type, rotate, position, rotateBlock }: Block & { rotateBlock: (n: number) => void }) => {
    return (
        <div className='border relative w-15 h-15 bg-pink-200' onClick={() => rotateBlock(position)}>
            <div className="absolute top-[50%] left-[50%] transform -translate-x-[50%] -translate-y-[50%] bg-red-600 text-white px-1 text-xs rounded-full z-1000">
                {index}
            </div>
            <div className="absolute top-1 right-1 transform  text-gray-500 px-1 text-xs rounded-full z-1000">
                {num}
            </div>
            <div className={` rotate-${rotate}`}>
                {blockPngs[type] && <img className="select-none" src={blockPngs[type]} />}
            </div>
        </div>
    );
}

export default Block;
