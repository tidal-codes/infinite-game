import { useEffect, useMemo, useState } from "react";
import type {
    BlockRotate,
    Level,
    ProccessedBlock,
} from "../@types";
import { randomHarmonizedColor } from "../utils/colors";
import useSfx from "./useSfx";


export default function useBoard(level: Level) {
    const [blocksMap, setBlocksMap] = useState<Map<number, ProccessedBlock>>(
        () => createBoard(level)
    );
    const { play } = useSfx();

    useEffect(() => {
        setBlocksMap(createBoard(level));
    }, [level]);

    const win = useMemo(() => {
        return checkForWin(blocksMap, level.winState);
    }, [blocksMap, level.winState]);

    function rotateBlock(position: number) {
        setBlocksMap(prevBoard => {
            const block = prevBoard.get(position);

            if (!block) {
                return prevBoard;
            }

            const nextBoard = new Map(prevBoard);

            nextBoard.set(position, {
                ...block,
                rotate: getNextRotation(block.rotate),
            });

            return nextBoard;
        });
        play("pop");
    }

    function getBlock(position: number) {
        return blocksMap.get(position) ?? null;
    }

    function getBlocks() {
        return Array.from(blocksMap.values());
    }

    return {
        blocksMap,
        win,
        rotateBlock,
        getBlock,
        getBlocks,
    };
}

function createBoard(level: Level): Map<number, ProccessedBlock> {
    const blocksMap = new Map<number, ProccessedBlock>();

    for (const block of Object.values(level.initial)) {
        if (blocksMap.has(block.position)) {
            console.error(`Duplicate block position detected: ${block.position}`);
            break;
        }

        blocksMap.set(block.position, {
            ...block,
            id: crypto.randomUUID(),
            color: randomHarmonizedColor(),
        });
    }

    return blocksMap;
}

function getNextRotation(rotation: BlockRotate): BlockRotate {
    return ((rotation + 1) % 4) as BlockRotate;
}

function checkForWin(
    blocksMap: Map<number, ProccessedBlock>,
    winState: Level["winState"]
): boolean {
    if (!winState.length) {
        return false;
    }

    return winState.every(state => {
        const block = blocksMap.get(state.position);

        if (!block) {
            return false;
        }

        return isRotationMatch(block.type, block.rotate, state.rotate);
    });
}

function isRotationMatch(
    blockType: ProccessedBlock["type"],
    blockRotation: BlockRotate,
    targetRotation: BlockRotate
): boolean {
    if (blockType !== "I") {
        return blockRotation === targetRotation;
    }

    return blockRotation % 2 === targetRotation % 2;
}