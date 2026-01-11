import type { BlockType } from "../@types";
import C from '../../public/1.png';
import I from '../../public/2.png';
import J from '../../public/3.png';
import V from '../../public/4.png';

export const blockPngs: Record<BlockType, string | null> = {
    C, I, J, V,
    EMPTY: null
}