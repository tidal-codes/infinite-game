import type { Block, BlockRotate, BlockType, Corner, Level, Side, SideType } from "../@types";
import RULES, { NEXT_BLOCK, ROTATES_BASE_ON_PREV_BLOCK } from "./rules";

export default function generateLevel(): Level {
    // console.clear()
    const generator = new LevelGenerator(36);
    generator.generate();
    const blocks = generator.getBlocks();
    const winState = generator.getWinState();


    return {
        initial: blocks,
        winState
    };
}


function getRandomBlockType(): BlockType {
    const num = Number(Math.random().toFixed(2));
    let type: BlockType = "J";
    if (num <= 0.25) {
        type = "I"
    } else if (num <= 0.50 && num >= 0.25) {
        type = "J"
    } else if (num <= 0.85 && num >= 0.50) {
        type = "V"
    } else if (num <= 1 && num >= 0.95) {
        type = "C"
    }
    return type
}
function getRandomPosition(availablePositions: number[]): number {
    const index = Math.floor(Math.random() * availablePositions.length);
    return availablePositions[index];
}
function getCorners(totalBlocks: number): Corner[] {
    if (Math.sqrt(totalBlocks) % 1 !== 0) throw Error('error');
    const sqrt = Math.sqrt(totalBlocks);
    return [
        { type: "TOP-LEFT", position: 0 },
        { type: "TOP-RIGHT", position: sqrt - 1 },
        { type: "BOTTOM-LEFT", position: totalBlocks - sqrt },
        { type: "BOTTOM-RIGHT", position: totalBlocks - 1 }
    ];
}
function getSideWalls(totalBlocks: number): Side[] {
    const corners = getCorners(totalBlocks);
    const sqrt = Math.sqrt(totalBlocks);
    const SIDES: Side[] = [];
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

interface CheckForRulesProps {
    type: BlockType
    previousBlockDetails?: Block
    position: number,
}

function checkForRules({ position, type, previousBlockDetails }: CheckForRulesProps) {
    const availableRotates: BlockRotate[] = mergeArrays(
        availableRotatesOnSides(type, position),
        previousBlockDetails ? availableRotatesPreviousBase(type, previousBlockDetails, position) : []
    )
    return availableRotates

}
function mergeArrays(primaryArray: BlockRotate[] | null, checkArray: BlockRotate[]) {
    if (!checkArray) throw new Error('merge error - checkArray array not defined');
    if (primaryArray) {
        if (primaryArray.length && checkArray.length) {
            return primaryArray.filter(number => checkArray.includes(number))
        } else {
            return primaryArray;
        }
    } else {
        return checkArray;
    }
}
function mergeCollisionArrays(firstBlockAvailableRotates: BlockRotate[], secondBlockAvailableRoutes: BlockRotate[]) {
    if (!firstBlockAvailableRotates.length || !secondBlockAvailableRoutes.length) return [] as BlockRotate[];
    return firstBlockAvailableRotates.filter(rotate => secondBlockAvailableRoutes.includes(rotate))
}
function availableRotatesOnSides(type: BlockType, position: number): BlockRotate[] | null {
    const sides = [...getCorners(36), ...getSideWalls(36)]
    const block = sides.find(block => block.position === position);
    if (!block) return null;
    const excludedRotates = RULES[block.type][type].rotates
    return [...excludedRotates]
}
function availableRotatesPreviousBase(type: BlockType, previousBlockDetails: Block, position: number) {
    const wichSideIs = getWhichSideIs(previousBlockDetails.position, position, 36);
    if (!wichSideIs) throw new Error("no side detect")
    let availableRotates;
    if (previousBlockDetails.type === "C") {
        availableRotates =
            ROTATES_BASE_ON_PREV_BLOCK[previousBlockDetails.type][previousBlockDetails.rotate][type]
    } else {
        // @ts-ignore
        availableRotates = ROTATES_BASE_ON_PREV_BLOCK[previousBlockDetails.type][previousBlockDetails.rotate][type][wichSideIs]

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
function getWhichSideIs(prevBlockPosition: number, currentBlockPosition: number, grid: number): SideType | undefined {
    if (currentBlockPosition - 1 === prevBlockPosition) return "RIGHT";
    if (currentBlockPosition + 1 === prevBlockPosition) return "LEFT";
    if (currentBlockPosition + Math.sqrt(grid) === prevBlockPosition) return "TOP";
    if (currentBlockPosition - Math.sqrt(grid) === prevBlockPosition) return "BOTTOM";
}
function getRandomRotate(): BlockRotate {
    return Math.round(Math.random() * 3) as BlockRotate;
}
function getBlockRoutes(block: Block, prevBlockPosition: number | null, grid: number) {
    const routes = NEXT_BLOCK[block.type][block.rotate](block.position, Math.sqrt(grid));
    if (prevBlockPosition !== null) {
        return routes.filter(position => position !== prevBlockPosition);
    }
    return routes;
}

interface GeneratedBlock {
    block: Block;
    routes: number[]
}

class LevelGenerator {
    private generatedBlocks: GeneratedBlock[] = [];
    constructor(private grid: number) { }

    private generateFirstBlock() {
        let position = null;
        const type = "C";
        let rotate = null;

        let isPlaceable = false;
        while (!isPlaceable) {
            position = getRandomPosition(this.getAvailablePositions());
            rotate = getRotate(checkForRules({ position, type }));
            if (typeof rotate !== "number") {
                rotate = getRandomRotate();
            }

            if (this.isPlaceable({
                position,
                rotate,
                type
            }, null)) {
                isPlaceable = true;
            }
        }
        this.addNewBlock({
            type,
            rotate: rotate!,
            position: position!
        }, null);
    }

    private getAvailablePositions(): number[] {
        const allPositions = Array.from({ length: this.grid }, (_, i) => i);
        return allPositions.filter(position => this.generatedBlocks.every(generated => generated.block.position !== position))
    }

    private generateNewBlock(): Block | undefined {
        const lastActive = this.getLastActiveBlockIndex();
        if (lastActive === -1) return;
        const prevBlock = this.generatedBlocks[lastActive].block;

        const workPosition = this.getLastActiveRoute();

        if (typeof workPosition !== "number" || !prevBlock || this.isBlockFilled(workPosition)) return;

        let blockType: BlockType | null = null;
        let blockRotate: BlockRotate | null = null;
        let isPlaceable = false;

        let i = 0;
        while (!isPlaceable) {
            if (i >= 200) {
                console.log("IT CAUSED INFINIT LOOP - GENERATE NEW BLOCK LOOP")
                break;
            }
            i++;
            blockType = getRandomBlockType();
            blockRotate = getRotate(checkForRules({
                position: workPosition,
                type: blockType,
                previousBlockDetails: prevBlock
            }))

            if (typeof blockRotate === "number") {
                isPlaceable = this.isPlaceable({
                    position: workPosition,
                    rotate: blockRotate,
                    type: blockType
                }, prevBlock.position)

            }
        }

        if (blockType === null || blockRotate === null) return;

        return {
            type: blockType,
            rotate: blockRotate,
            position: workPosition
        }
    }

    private addNewBlock(block: Block, prevBlockPosition: number | null) {
        this.generatedBlocks = [
            ...this.generatedBlocks,
            {
                block,
                routes: getBlockRoutes(block, prevBlockPosition, this.grid)
            }
        ]
    }

    private getLastActiveRoute() {
        let lastActiveBlockIndex = this.getLastActiveBlockIndex();
        if (lastActiveBlockIndex === -1) return undefined;
        // return this.generatedBlocks[lastActiveRouteIndex].routes.pop()
        const last = this.generatedBlocks[lastActiveBlockIndex];
        const lastRoute = last.routes[last.routes.length - 1];
        return lastRoute

        // const lastActiveBlock = this.generatedBlocks[lastActiveBlockIndex];
        // this.generatedBlocks = this.generatedBlocks.map((generate, i) => {
        //     if (i === lastActiveBlockIndex) {
        //         return {
        //             ...generate,
        //             routes: generate.routes.slice(0, -1)
        //         }
        //     }
        //     return generate;
        // })
        // return lastActiveBlock.routes[lastActiveBlock.routes.length - 1];
    }
    //     return null
    // }

    private getLastActiveBlockIndex() {

        for (let i = this.generatedBlocks.length - 1; i >= 0; i--) {
            const block = this.generatedBlocks[i];
            if (Array.isArray(block.routes) && block.routes.length > 0) {
                return i;
            }
        }
        return -1;
    }

    private shouldGenerate(): boolean {
        return this.generatedBlocks.some(generated => generated.routes.length)
    }

    private isBlockFilled(position: number): boolean {
        return this.generatedBlocks.some(generated => generated.block.position === position);
    }
    private isPlaceable(block: Block, prevBlockPosition: number | null): boolean {
        const routes = getBlockRoutes(block, prevBlockPosition, this.grid)
        if (routes.some(route => this.generatedBlocks.find(generated => generated.block.position === route) !== undefined)) {
            return false;
        }
        return true;
    }
    private isCollisionBlockPlaceable(block: Block, collisionBlocks: Block[]): boolean {
        const routes = getBlockRoutes(block, null, this.grid).filter(route => collisionBlocks.every(block => block.position !== route))
        if (routes.some(route => this.generatedBlocks.find(generated => generated.block.position === route) !== undefined)) {
            return false;
        }
        return true;
    }

    private findCollision(
        newBlock: Block,
        newRoutes: number[]
    ): { blocks: Block[], collision: number }[] | null {

        const collisions: { blocks: Block[], collision: number }[] = [];

        for (const route of newRoutes) {
            const collidedBlocks: Block[] = [];

            for (const g of this.generatedBlocks) {
                if (g.routes.includes(route)) {
                    collidedBlocks.push(g.block);
                }
            }

            if (collidedBlocks.length > 0) {
                collisions.push({
                    blocks: [newBlock, ...collidedBlocks],
                    collision: route
                });
            }
        }

        return collisions.length ? collisions : null;
    }

    private removeRoutesFromAll(routes: number[]) {
        if (!routes || routes.length === 0) return;
        const toRemove = new Set(routes);
        this.generatedBlocks = this.generatedBlocks.map(g => ({
            ...g,
            routes: g.routes.filter(r => !toRemove.has(r))
        }));
        for (const r of routes) {
            const still = this.generatedBlocks.filter(g => g.routes.includes(r));
            if (still.length > 0) {
                console.error('Route not removed after removeRoutesFromAll:', r, 'remaining blocks:', still);
            }
        }
    }


    private generateCollisionBlock(collisionPosition: number, blocks: Block[]): Block | undefined {
        if (this.isBlockFilled(collisionPosition)) return;
        let blockType: BlockType | null = null;
        let blockRotate: BlockRotate | null = null;
        let isPlaceable: boolean = false;
        let i = 0;
        while (!isPlaceable) {
            if (i >= 600) {
                console.log("IT IS COUSING INFINIT LOOP - GENERATE COLL BLOCK")
                break;
            }
            i++;

            blockType = getRandomBlockType();
            const firstBlockAvailableRoutes = checkForRules({
                position: collisionPosition,
                type: blockType,
                previousBlockDetails: {
                    position: blocks[0].position,
                    rotate: blocks[0].rotate,
                    type: blocks[0].type
                }

            });
            const secondBlockAvailableRoutes = checkForRules({
                position: collisionPosition,
                type: blockType,
                previousBlockDetails: {
                    position: blocks[1].position,
                    rotate: blocks[1].rotate,
                    type: blocks[1].type
                }
            })

            blockRotate = getRotate(mergeCollisionArrays(
                firstBlockAvailableRoutes,
                secondBlockAvailableRoutes
            ))


            if (typeof blockRotate === "number") {
                isPlaceable = this.isCollisionBlockPlaceable({
                    position: collisionPosition,
                    rotate: blockRotate,
                    type: blockType,
                }, blocks)
            }
        }

        if (blockType === null || blockRotate === null) return;

        return {
            type: blockType,
            rotate: blockRotate,
            position: collisionPosition
        }
    }

    public generate() {
        while (this.getAvailablePositions().length > 15) {
            this.generateFirstBlock();

            while (this.shouldGenerate()) {
                const newBlock = this.generateNewBlock();
                if (!newBlock) break;

                const lastActiveBlockIndex = this.getLastActiveBlockIndex();

                type Process = { block: Block, previousBlocks: Block[] }

                const pendingBlocks: Process[] = [{
                    block: newBlock,
                    previousBlocks: [this.generatedBlocks[lastActiveBlockIndex].block]
                }];
                const routesToRemove = new Set<number>()
                const blocksToAdd: Process[] = [];

                while (pendingBlocks.length > 0) {
                    const process = pendingBlocks.shift()!;
                    const processBlockRoutes = getBlockRoutes(process.block, null, this.grid).filter(route => process.previousBlocks.every(block => route !== block.position));
                    const collisions = this.findCollision(process.block, processBlockRoutes);
                    blocksToAdd.push(process);

                    if (!collisions || collisions.length === 0) continue;

                    for (const collision of collisions) {
                        const collisionBlock = this.generateCollisionBlock(collision.collision, collision.blocks);
                        if (!collisionBlock) break;

                        pendingBlocks.push({
                            block: collisionBlock,
                            previousBlocks: collision.blocks
                        })

                        routesToRemove.add(collisionBlock.position);
                    }
                }

                for (const blockToAdd of blocksToAdd) {
                    this.generatedBlocks.push({
                        block: blockToAdd.block,
                        routes: getBlockRoutes(blockToAdd.block, null, this.grid).filter(route => blockToAdd.previousBlocks.every(block => route !== block.position))
                    })
                }
                this.removeRoutesFromAll(blocksToAdd.map(blockToAdd => blockToAdd.block.position));
            }
        }
    }

    public getBlocks() {
        const blocks: Record<number, Block> = {};
        this.generatedBlocks.forEach(generated => {
            blocks[generated.block.position] = {
                ...generated.block,
                rotate: getRandomRotate()
            }

        })
        return blocks
    }

    public getWinState() {
        const winState: {
            position: number;
            rotate: BlockRotate
        }[] = [];

        this.generatedBlocks.forEach(generated => {
            winState.push({
                position: generated.block.position,
                rotate: generated.block.rotate
            });
        })

        return winState;
    }

}


