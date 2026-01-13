import { useEffect, useState } from "react";
import type { Block, BlockRotate } from "../@types";

type BoardType = {
    initial: Record<number, Block>;
    winState: BlockRotate[]
}

export default function useBoard(level: BoardType) {
    const [board, setBoard] = useState<Block[]>();
    const [win, setWin] = useState(false);

    useEffect(() => {

            const board = Array.from({ length: 36 }).map((_, i) => {
                if (!level.initial[i]) {
                    return ({
                        type: "EMPTY",
                        rotate: 0,
                        position: i
                    } as Block)
                }
                return ({
                    type: level.initial[i].type,
                    rotate: level.initial[i].rotate,
                    position: level.initial[i].position,
                    index: level.initial[i].index
                } as Block)

            });
            setBoard(board);
    }, [level])

    // useEffect(() => {
    //     if (!board) return;
    //     const win = checkForWin(board || [], level.winState)
    // }, [board, level])

    function rotateBlock(position: number) {
        setBoard(prev => prev ? prev.map(block => {
            if (block.position === position) {
                return ({
                    ...block,
                    rotate: getNewRotation(block.rotate)
                })
            }
            return block
        }) : [])
    }

    return {
        board,
        rotateBlock
    };
}

function getNewRotation(prevRotate: number): BlockRotate {
    if (prevRotate + 1 > 3) return 0;
    return prevRotate + 1 as BlockRotate
}

function checkForWin(blocks: Block[], winState: BlockRotate[]) {
    const isWon = blocks.every((block, index) => {
        if (block.type === "I") {
            if (winState[index] % 2 === 0) {
                if (block.rotate === 0 || block.rotate === 2) return true;
                return false;
            } else {
                if (block.rotate === 1 || block.rotate === 3) return true;
                return false;
            }
        }
        return block.rotate === winState[index]
    })
    if (isWon) console.log("isWon")
    return isWon
}