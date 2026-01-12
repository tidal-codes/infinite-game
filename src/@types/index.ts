export type BlockType = "C" | "I" | "V" | "J" | "EMPTY"
export type BlockRotate = 0 | 1 | 2 | 3
export interface Block {
    type: BlockType,
    rotate: BlockRotate,
    position: number
}
export interface Level { initial: Record<number, Block>, winState: BlockRotate[] }