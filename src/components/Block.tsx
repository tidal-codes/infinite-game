import type { Block } from "../@types";
import { blockPngs } from "../data/blocks";
import './style.css';

const Block = ({ type, rotate, position, rotateBlock }: Block & { rotateBlock: (n: number) => void }) => {
    return (
        <div className='w-15 h-15 bg-pink-200' onClick={() => rotateBlock(position)}>
            <div className={`transition rotate-${rotate}`}>
                {blockPngs[type] && <img className="select-none" src={blockPngs[type]} />}
            </div>
        </div>
    );
}

export default Block;
