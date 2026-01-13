export type BlockType = "C" | "I" | "V" | "J"
export type BlockRotate = 0 | 1 | 2 | 3
export interface Block {
    type: BlockType,
    rotate: BlockRotate,
    position: number
}
export interface Level { initial: Record<number, Block>, winState: BlockRotate[] }

export type CornerType = "TOP-LEFT" | "TOP-RIGHT" | "BOTTOM-LEFT" | "BOTTOM-RIGHT";
export type SideType = "TOP" | "LEFT" | "BOTTOM" | "RIGHT"
export interface Corner {
    type: CornerType,
    position: number
}
export interface Side {
    type: SideType,
    position: number
}
