import { useEffect, useState } from "react";
import type { Block, BlockRotate, Level, ProccessedBlock } from "../@types";
import { randomHarmonizedColor } from "../utils/colors";


export default function useBoard(level: Level) {
    const [board, setBoard] = useState<(ProccessedBlock | null)[]>([]);
    const [win, setWin] = useState(false);

    useEffect(() => {
        if (level.winState.length) {
            const board = Array.from({ length: 36 }).map((_, i) => {
                if (!level.initial[i]) {
                    return null;
                }
                return ({
                    type: level.initial[i].type,
                    rotate: level.initial[i].rotate,
                    position: level.initial[i].position,
                    color : randomHarmonizedColor()
                } as ProccessedBlock)

            });
            setBoard(board);
        }
    }, [level])

    useEffect(() => {
        if (board.length && level.winState.length) {
            const win = checkForWin(board, level.winState)
            console.log("WIN STATE", win)
        }
    }, [board])

    function rotateBlock(position: number) {
        setBoard(prev => prev ?
            prev.map(block => {
                if (!block) return block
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

function checkForWin(blocks: (Block | null)[], winState: Level["winState"]) {
    return winState.every(state => {
        const block = blocks.find(block => block?.position === state.position);
        if (!block) throw new Error("no blocks were found");
        if (block.type === "I") {
            if (state.rotate % 2 === 0) {
                if (block.rotate === 0 || block.rotate === 2) return true;
                return false;
            } else {
                if (block.rotate === 1 || block.rotate === 3) return true;
                return false;
            }
        }

        return block.rotate === state.rotate;

        // return block !== null;

        // console.log("------------------------------")
        // console.log("WIN STATE" , state)
        // console.log("BLOCK FOR THIS STATE" , block)
        // console.log("------------------------------")

        return true
        // if (block.type === "I") {
        //     if (state.rotate % 2 === 0) {
        //         if (block.rotate === 0 || block.rotate === 2) return true;
        //         return false;
        //     } else {
        //         if (block.rotate === 1 || block.rotate === 3) return true;
        //         return false;
        //     }
        // }

        // return block.rotate === state.rotate;
    })

}