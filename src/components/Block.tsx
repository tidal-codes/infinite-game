import type { BlockRotate, BlockType } from "../@types";
import { CShape, IShape, JShape, VShape } from "../assets/shapes";
import BlockWrapper from "./BlockWrapper";
import Bubble from "./Bubble";
import './style.css';

type BlockProps = {
    type: "EMPTY",
    rotate?: undefined,
    position?: undefined,
    rotateBlock?: undefined,
    winState?: undefined,
    color?: undefined
} | {
    type: BlockType,
    rotate: BlockRotate,
    position: number,
    color: string,
    winState: boolean,
    rotateBlock: (n: number) => void
}

const Block = ({ type, rotate, position, winState, color, rotateBlock }: BlockProps) => {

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
        <BlockWrapper>
            <div className='relative w-15 h-15 bg-transparent' onClick={() => rotateBlock(position)}>
                <div
                    className={` rotate-${rotate}`}

                >
                    {getShape()}
                </div>
                {
                    type === "C" && (
                        <Bubble winState={winState} />
                    )
                }
            </div>
        </BlockWrapper>
    );
}

export default Block;
