export type BlockType = "C" | "I" | "V" | "J"
export type BlockRotate = 0 | 1 | 2 | 3
export interface Block {
    type: BlockType,
    rotate: BlockRotate,
    position: number,
}
export interface ProccessedBlock extends Block {
    id: string;
    color: string;
}
export interface Level {
    initial: Record<number, Block>,
    winState: {
        position: number;
        rotate: BlockRotate
    }[]
}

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

// ---------------------------------------------
type CRotate = {
    [R in BlockRotate]: Record<BlockType, BlockRotate[]>;
}
type JRotate = {
    0: Record<BlockType, Record<"TOP" | "RIGHT", BlockRotate[]>>;
    1: Record<BlockType, Record<"BOTTOM" | "RIGHT", BlockRotate[]>>;
    2: Record<BlockType, Record<"BOTTOM" | "LEFT", BlockRotate[]>>;
    3: Record<BlockType, Record<"TOP" | "LEFT", BlockRotate[]>>;
}
type IRotate = {
    0: Record<BlockType, Record<"TOP" | "BOTTOM", BlockRotate[]>>;
    1: Record<BlockType, Record<"LEFT" | "RIGHT", BlockRotate[]>>;
    2: Record<BlockType, Record<"TOP" | "BOTTOM", BlockRotate[]>>;
    3: Record<BlockType, Record<"LEFT" | "RIGHT", BlockRotate[]>>;
}
type VRotate = {
    0: Record<BlockType, Record<"TOP" | "RIGHT" | "LEFT", BlockRotate[]>>;
    1: Record<BlockType, Record<"TOP" | "BOTTOM" | "RIGHT", BlockRotate[]>>;
    2: Record<BlockType, Record<"BOTTOM" | "LEFT" | "RIGHT", BlockRotate[]>>;
    3: Record<BlockType, Record<"TOP" | "BOTTOM" | "LEFT", BlockRotate[]>>;
}

export type RotateBaseOnPrevBlockType = {
    "C": CRotate;
    "J": JRotate;
    "I": IRotate;
    "V": VRotate;
}