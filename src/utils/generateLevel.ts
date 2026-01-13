import type { Block, BlockRotate, BlockType, Level } from "../@types";
import RULES, { NEXT_BLOCK, ROTATES_BASE_ON_PREV_BLOCK, ROTATES_BASE_ON_PREV_BLOCK2 } from "./rules";

export default function generateLevel(): Level {
    console.clear()
    const generator = new LevelGenerator(36);
    generator.generate();
    const blocks = generator.getBlocks();


    return {
        initial: blocks,
        winState: []
    };
}

function getRandomBlockType(): Exclude<BlockType, "EMPTY"> {
    const num = Number(Math.random().toFixed(2));
    let type = "J";
    if (num <= 0.25) {
        type = "I"
    } else if (num <= 0.50 && num >= 0.25) {
        type = "J"
    } else if (num <= 0.85 && num >= 0.50) {
        type = "V"
    } else if (num <= 1 && num >= 0.95) {
        type = "C"
    }
    return type as Exclude<BlockType, "EMPTY">
}
function getRandomPosition(max: number) {
    return Math.floor(Math.random() * max);
}

function getNewC(position: number) {
    const type: BlockType = "C";


}

function getCorners(totalBlocks: number) {
    if (Math.sqrt(totalBlocks) % 1 !== 0) throw Error('error');
    const sqrt = Math.sqrt(totalBlocks);
    return [
        { type: "TOP-LEFT", position: 0 },
        { type: "TOP-RIGHT", position: sqrt - 1 },
        { type: "BOTTOM-LEFT", position: totalBlocks - sqrt },
        { type: "BOTTOM-RIGHT", position: totalBlocks - 1 }
    ];
}
function getSideWalls(totalBlocks: number) {
    const corners = getCorners(totalBlocks);
    const sqrt = Math.sqrt(totalBlocks);
    const SIDES = [];
    //TOP SIDE
    for (let i = corners[0].position + 1; i <= corners[1].position - 1; i++) {
        SIDES.push({
            type: "TOP",
            position: i
        })
    }
    //BOTTOM SIDE
    for (let i = corners[2].position + 1; i <= corners[3].position - 1; i++) {
        SIDES.push({
            type: "BOTTOM",
            position: i
        })
    }
    //LEFT SIDE
    for (let i = corners[0].position + sqrt; i < corners[2].position; i += sqrt) {
        SIDES.push({
            type: "LEFT",
            position: i
        })
    }
    //RIGHT SIDE
    for (let i = corners[1].position + sqrt; i < corners[3].position; i += sqrt) {
        SIDES.push({
            type: "RIGHT",
            position: i
        })
    }

    return SIDES;
}


interface CheckForRulesType {
    type: Exclude<BlockType, "EMPTY">,
    prevDetails?: {
        type: Exclude<BlockType, "EMPTY">,
        rotate: BlockRotate,
        position: number
    },
    position: number,
}

function checkForRules({ position, type, prevDetails }: CheckForRulesType) {
    const availableRotates = includes(
        get_available_rotates_on_sides(type, position),
        prevDetails ? get_available_rotates_prev_base(type, prevDetails, position) : []
    )
    return availableRotates as BlockRotate[]

}
function includes(firstArray: number[] | null | undefined, secondArray: number[]) {
    if (!secondArray) throw new Error('includes error - second array not defined');
    if (firstArray) {
        if (firstArray.length) {
            if (secondArray.length) {
                return firstArray.filter(number => secondArray.includes(number))
            } else {
                return firstArray;
            }
        } else {
            return firstArray;
        }
    } else {
        return secondArray;
    }
}

function get_available_rotates_on_sides(type: Exclude<BlockType, "EMPTY">, position: number) {
    const sides = [...getCorners(36), ...getSideWalls(36)]
    const block = sides.find(block => block.position === position);
    if (!block) return null;
    const excludedRotates = RULES[block.type as "TOP-LEFT"][type].rotates
    return [...excludedRotates]
}

function getFilteredArray(primaryArray: number[], excludedItems: number[]) {
    return primaryArray.filter(number => !excludedItems.includes(number))
}

function get_available_rotates_prev_base(type: Exclude<BlockType, "EMPTY">,
    prevDetails: {
        type: Exclude<BlockType, "EMPTY">,
        rotate: BlockRotate,
        position: number
    }, position: number) {
    const wichSideIs = getWhichSideIs(prevDetails.position, position, 36);
    let availableRotates;
    if (prevDetails.type === "C") {
        availableRotates = ROTATES_BASE_ON_PREV_BLOCK2[prevDetails.type][prevDetails.rotate][type]
    }
    if (prevDetails.type === "I") {
        availableRotates = ROTATES_BASE_ON_PREV_BLOCK2[prevDetails.type][prevDetails.rotate][type][wichSideIs]
    }
    if (prevDetails.type === "J") {
        availableRotates = ROTATES_BASE_ON_PREV_BLOCK2[prevDetails.type][prevDetails.rotate][type][wichSideIs]
    }
    if (prevDetails.type === "V") {
        availableRotates = ROTATES_BASE_ON_PREV_BLOCK2[prevDetails.type][prevDetails.rotate][type][wichSideIs]
    }
    return availableRotates
}

function getRotate(availableRotates: BlockRotate[] | null) {
    if (!availableRotates?.length) {
        return null;
    }
    const randomlySelectedRotate = availableRotates[Math.floor(Math.random() * availableRotates.length)]
    return randomlySelectedRotate;
}

function getWhichSideIs(prevBlockPosition: number, currentBlockPosition: number, grid: number) {
    if (currentBlockPosition - 1 === prevBlockPosition) return "RIGHT";
    if (currentBlockPosition + 1 === prevBlockPosition) return "LEFT";
    if (currentBlockPosition + Math.sqrt(grid) === prevBlockPosition) return "TOP";
    if (currentBlockPosition - Math.sqrt(grid) === prevBlockPosition) return "BOTTOM";
}

function getRandomRotate(): BlockRotate {
    return Math.round(Math.random() * 3) as BlockRotate;
}

class BlockTree {
    private queue: number[] = [];
    private blocks: Block[] = [];

    constructor(private grid: number) { }

    createFirstBlock() {
        const position = getRandomPosition(this.grid);
        const type = "C";
        let rotate = getRotate(checkForRules({ position, type }));
        if (rotate === null || rotate === undefined) {
            rotate = getRandomRotate();
        }
        const block: Block = {
            type,
            rotate,
            position
        }
        this.addNewBlock(block);
        this.addToQueue(NEXT_BLOCK[type][block.rotate](block.position, Math.sqrt(this.grid)))

    }
    addToQueue(positions: number[]) {
        for (const position of positions) {
            this.queue.push(position)
        }
    }
    removeFromQueue(position: number) {
        this.queue = this.queue.filter(number => number !== position);
    }
    startCreating() {
        this.createFirstBlock();
        //generate blocks untill queue is empty
        let i = 0;
        // while (typeof this.getNextPosition() === "number") {
        while (i < 12) {
            this.createNewBlock();
            i++;
        }
    }


    createNewBlock() {
        const workBlockPosition = this.getNextPosition();
        const prevBlock = this.getBlocks()[this.blocks.length - 1]
        if (this.getBlocks().find(block => block.position === workBlockPosition)) {
        }
        const block = this.getMatchedBlock(prevBlock, workBlockPosition)

        this.addNewBlock(block);
        this.removeFromQueue(workBlockPosition);
        this.addToQueue(this.getNextBlockPositions(block.type, block.rotate, block.position).filter(position => position !== prevBlock.position))
    }


    getMatchedBlock(prevBlock: Block, position: number) {
        let type: BlockType | null = null;
        let rotate: BlockRotate | null = null;
        while (typeof rotate !== "number" || !type) {
            type = getRandomBlockType();
            rotate = getRotate(checkForRules({
                position, type, prevDetails: {
                    rotate: prevBlock.rotate,
                    type: prevBlock.type,
                    position: prevBlock.position
                }
            }))
            if (typeof rotate === "number") {
                const nextPositions = this.getNextBlockPositions(type, rotate, position).filter(position => position !== prevBlock.position)
                if (
                    nextPositions.some(position => this.getBlocks().find(block => block.position === position))
                ) {
                    type = null;
                }
            }

        }
        return {
            type,
            rotate,
            position
        } as Block
    }
    addNewBlock(block: Block) {
        this.blocks.push(block)
    }
    getNextBlockPositions(type: Exclude<BlockType, "EMPTY">, rotate: BlockRotate, position: number) {
        return NEXT_BLOCK[type][rotate]?.(position, Math.sqrt(this.grid))
    }
    getNextPosition() {
        return this.queue[this.queue.length - 1]
    }
    getBlocks() {
        return this.blocks
    }
    getWinState() {
        return this.blocks.map(block => block.rotate);
    }
}

interface BlockType {
    type: "C" | "I" | "J" | "V",
    position: number,
    rotate: BlockRotate
}
interface GeneratedBlock {
    block: BlockType;
    routes: number[]
}


class LevelGenerator {
    private generatedBlocks: GeneratedBlock[] = [];
    constructor(private grid: number) { }

    private generateFirstBlock() {
        const position = getRandomPosition(this.grid);
        const type = "C";
        let rotate = getRotate(checkForRules({ position, type }));
        if (typeof rotate !== "number") {
            rotate = getRandomRotate();
        }
        this.addNewBlock({
            type,
            rotate,
            position
        });
    }
    private generateNewBlock() {
        const prevBlock: BlockType = this.generatedBlocks[this.getLastActiveBlockIndex()].block;
        const workPosition = this.getLastActiveRoute();
        if (typeof workPosition !== "number") return;


        let blockType: BlockType["type"] | null = null;
        let blockRotate: BlockType["rotate"] | null = null;
        let isPlaceable: boolean = false;

        while (!isPlaceable) {
            blockType = getRandomBlockType();
            blockRotate = getRotate(checkForRules({
                position: workPosition,
                type: blockType,
                prevDetails: prevBlock
            }))

            if (typeof blockRotate === "number") {
                isPlaceable = this.isPlaceable({
                    position: workPosition,
                    rotate: blockRotate,
                    type: blockType
                }, prevBlock.position)

            }
        }

        this.addNewBlock({
            type: blockType,
            rotate: blockRotate,
            position: workPosition
        }, prevBlock.position)
    }

    private addNewBlock(block: BlockType, prevBlockPosition: number) {

        this.generatedBlocks.push({
            block,
            routes: getBlockRoutes(block, prevBlockPosition, this.grid)
        })
    }

    private getLastActiveRoute() {
        let lastActiveRouteIndex = this.getLastActiveBlockIndex();
        if (typeof lastActiveRouteIndex === "number") {
            return this.generatedBlocks[lastActiveRouteIndex].routes.pop()
        }
        return null
    }
    private getLastActiveBlockIndex() {
        let lastActiveBlockIndex: number | null = null;
        this.generatedBlocks.forEach((block, index) => {
            if (block.routes.length) {
                lastActiveBlockIndex = index;
            }
        })
        return lastActiveBlockIndex
    }
    private shouldGenerate(): boolean {
        return this.generatedBlocks.some(generated => generated.routes.length)
    }
    private isPlaceable(block: BlockType, prevBlockPosition: number): boolean {
        const routes = getBlockRoutes(block, prevBlockPosition, this.grid)
        if (routes.some(route => this.generatedBlocks.find(generated => generated.block.position === route))) {
            return false;
        } else {
            return true;
        }
    }
    private isCollisionBlockPlaceable(block: BlockType, collisionBlocks: BlockType[]): boolean {
        const routes = NEXT_BLOCK[block.type][block.rotate](block.position, Math.sqrt(this.grid))
            .filter(route => collisionBlocks.every(block => block.position !== route))
        console.log("AVAILABLE ROUTES FOR THIS BLOCK -", block, "ROUTES -", routes)
        if (routes.some(route => this.generatedBlocks.find(generated => generated.block.position === route))) {
            return false;
        } else {
            return true;
        }

    }
    private findCollision(): { blocks: BlockType[], collision: number }[] | null {
        const collisions: { blocks: BlockType[], collision: number }[] = [];
        this.generatedBlocks.forEach((generated, i) => {
            if (!this.generatedBlocks[i + 1]) return;
            for (let index = i + 1; index < this.generatedBlocks.length; index++) {
                generated.routes.forEach(route => {
                    if (this.generatedBlocks[index].routes.includes(route)) {
                        collisions.push({
                            collision: route,
                            blocks: [
                                generated.block,
                                this.generatedBlocks[index].block
                            ]
                        })
                        this.removeRouteFromAll(route);
                    }
                })
            }
        })
        return collisions;
    }
    private removeRouteFromAll(route: number) {
        this.generatedBlocks.forEach(generated => {
            generated.routes = generated.routes.filter(num => num !== route)
        })
    }
    private generateCollisionBlock(collisionPosition: number, blocks: BlockType[]) {
        let blockType: BlockType["type"] | null = null;
        let blockRotate: BlockType["rotate"] | null = null;
        let isPlaceable: boolean = false;

        while (!isPlaceable) {
            blockType = getRandomBlockType();
            blockRotate = getRotate(
                includes(checkForRules({
                    position: collisionPosition,
                    type: blockType,
                    prevDetails: {
                        position: blocks[0].position,
                        rotate: blocks[0].rotate,
                        type: blocks[0].type
                    }

                }), checkForRules({
                    position: collisionPosition,
                    type: blockType,
                    prevDetails: {
                        position: blocks[1].position,
                        rotate: blocks[1].rotate,
                        type: blocks[1].type
                    }
                })) as BlockRotate[]
            )
            if (typeof blockRotate === "number") {
                isPlaceable = this.isCollisionBlockPlaceable({
                    position: collisionPosition,
                    rotate: blockRotate,
                    type: blockType,
                }, blocks)
            }
        }
        console.log("BLOCK TYPE | BLOCK ROTATE", blockType, blockRotate)
        this.addCollisionBlock({
            position: collisionPosition,
            type: blockType,
            rotate: blockRotate
        }, blocks)
    }
    private addCollisionBlock(block: BlockType, prevBlocks: BlockType[]) {
        const routes = NEXT_BLOCK[block.type][block.rotate](block.position, Math.sqrt(this.grid))
            .filter(position => prevBlocks.every(block => block.position !== position))
        this.generatedBlocks.push({
            block,
            routes
        })
    }
    public generate() {
        this.generateFirstBlock();
        while (this.shouldGenerate()) {

            this.generateNewBlock();
            const collisions = this.findCollision()

            if (collisions && collisions.length >= 1) {
                this.generateCollisionBlock(collisions[0].collision, collisions[0].blocks);
            }
        }

    }
    public getBlocks() {
        const blocks: Record<number, BlockType> = {};

        this.generatedBlocks.forEach((generated, index) => {
            generated.block["index"] = index;
            blocks[generated.block.position] = generated.block

        })
        return blocks

        // for (const generated of this.generatedBlocks) {
        //     blocks[generated.block.position] = generated.block
        // }
        // return blocks;
    }

}

function getBlockRoutes(block: BlockType, prevBlockPosition: number, grid: number) {
    return NEXT_BLOCK[block.type][block.rotate](block.position, Math.sqrt(grid)).filter(position => position !== prevBlockPosition)
}