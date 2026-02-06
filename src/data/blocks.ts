import type { BlockType } from "../@types";
import C from '/1.svg';
import I from '/2.svg';
import J from '/3.svg';
import V from '/4.svg';

export const blockPngs: Record<BlockType, string | null> = {
    C, I, J, V,
    EMPTY: null
}