import type { BlockRotate, BlockType } from "../@types";
import { CShape, IShape, JShape, VShape } from "../assets/shapes";
import { randomHarmonizedColor } from "../utils/colors";
import './style.css';

type BlockProps = {
    type: "EMPTY",
    rotate?: undefined,
    position?: undefined,
    rotateBlock?: undefined,
    color?: undefined
} | {
    type: BlockType,
    rotate: BlockRotate,
    position: number,
    color: string,
    rotateBlock: (n: number) => void
}

const Block = ({ type, rotate, position, color, rotateBlock }: BlockProps) => {
    function getShape() {
        switch (type) {
            case "C":
                return <CShape color={color} />;
            case "I":
                return <IShape color={color} />;
            case "J":
                return <JShape color={color} />;
            case "V":
                return <VShape color={color} />
            default:
                throw new Error("wrong type");
        }
    }


    if (type === "EMPTY") {
        return (
            <div className='relative w-15 h-15 bg-transparent'>
                <div className={` rotate-${rotate} w-full h-full`}>
                </div>
            </div>
        )
    }
    return (
        <div className='relative w-15 h-15 bg-transparent' onClick={() => rotateBlock(position)}>
            <div className={` rotate-${rotate}`}>
                {getShape()}
                {/* {blockPngs[type] && <img className="select-none" src={blockPngs[type]} />} */}
            </div>
        </div>
    );
}

export default Block;
