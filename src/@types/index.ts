export type BlockType = "C" | "I" | "V" | "J";
export type BlockRotate = 0 | 1 | 2 | 3;

export interface Block {
    type: BlockType;
    rotate: BlockRotate;
    position: number;
}

export interface ProccessedBlock extends Block {
    id: string;
    color: string;
}

export interface Level {
    initial: Record<number, Block>;
    winState: {
        position: number;
        rotate: BlockRotate;
    }[];
}

export type CornerType = "TOP-LEFT" | "TOP-RIGHT" | "BOTTOM-LEFT" | "BOTTOM-RIGHT";
export type SideType = "TOP" | "LEFT" | "BOTTOM" | "RIGHT";

export interface Corner {
    type: CornerType;
    position: number;
}

export interface Side {
    type: SideType;
    position: number;
}

export type SideRulesType = Record<
    CornerType | SideType,
    Record<BlockType, { rotates: readonly BlockRotate[] }>
>;

type CRotate = Record<BlockRotate, Record<BlockType, readonly BlockRotate[]>>;

type DirectionalRotateMap = Record<
    BlockRotate,
    Record<BlockType, Partial<Record<SideType, readonly BlockRotate[]>>>
>;

export type RotateBaseOnPrevBlockType = {
    C: CRotate;
    I: DirectionalRotateMap;
    J: DirectionalRotateMap;
    V: DirectionalRotateMap;
};