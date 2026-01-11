import type { Block, BlockRotate } from "../@types";

export const LEVELS_DATA: { initial: Record<number, Block>, winState: BlockRotate[] }[] = [
    {
        initial: {
            1: {
                type: "C",
                rotate: 1,
                position: 1
            },
            3: {
                type: "C",
                rotate: 2,
                position: 3
            },
            6: {
                type: "C",
                rotate: 2,
                position: 6
            },
            7: {
                type: "V",
                rotate: 1,
                position: 7
            },
            8: {
                type: "C",
                rotate: 1,
                position: 8
            },
            9: {
                type: "I",
                rotate: 2,
                position: 9
            },
            13: {
                type: "V",
                rotate: 1,
                position: 13
            },
            14: {
                type: "V",
                rotate: 1,
                position: 14
            },
            15: {
                type: "I",
                rotate: 2,
                position: 15
            },
            19: {
                type: "V",
                rotate: 1,
                position: 19
            },
            20: {
                type: "V",
                rotate: 1,
                position: 20
            },
            21: {
                type: "V",
                rotate: 1,
                position: 21
            },
            22: {
                type: "C",
                rotate: 1,
                position: 22
            },
            25: {
                type: "J",
                rotate: 1,
                position: 25
            },
            26: {
                type: "J",
                rotate: 1,
                position: 26
            },
            27: {
                type: "I",
                rotate: 3,
                position: 27
            },
            31: {
                type: "C",
                rotate: 1,
                position: 31
            },
            32: {
                type: "I",
                rotate: 3,
                position: 32
            },
            33: {
                type: "J",
                rotate: 1,
                position: 33
            }
        },
        winState: [
            0,
            2,
            0,
            2,
            0,
            0,
            1,
            3,
            2,
            2,
            0,
            0,
            0,
            1,
            3,
            2,
            0,
            0,
            0,
            1,
            3,
            1,
            3,
            0,
            0,
            0,
            3,
            0,
            0,
            0,
            0,
            1,
            3,
            3,
            0,
            0
        ]
    }
]