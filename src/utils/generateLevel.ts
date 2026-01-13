import type { Block, BlockRotate, BlockType, Corner, Level, Side, SideType } from "../@types";
import RULES, { NEXT_BLOCK, ROTATES_BASE_ON_PREV_BLOCK2 } from "./rules";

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
function getRandomPosition(grid: number): number {
    return Math.floor(Math.random() * grid);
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
    let availableRotates;
    if (previousBlockDetails.type === "C") {
        availableRotates = ROTATES_BASE_ON_PREV_BLOCK2[previousBlockDetails.type][previousBlockDetails.rotate][type]
    } else {
        availableRotates = ROTATES_BASE_ON_PREV_BLOCK2[previousBlockDetails.type][previousBlockDetails.rotate][type][wichSideIs]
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
        }, null);
    }

    private generateNewBlock() {

        if (this.getLastActiveBlockIndex() < 0) {
            console.log("------------ LAST ACTIVE BLOCK INDEX NOT FOUND -------------")
            this.generatedBlocks
        }
        const prevBlock: Block = this.generatedBlocks[this.getLastActiveBlockIndex()].block;
        const workPosition = this.getLastActiveRoute();

        if (typeof workPosition !== "number" || !prevBlock) return;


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
        this.addNewBlock({
            type: blockType,
            rotate: blockRotate,
            position: workPosition
        }, prevBlock.position)
    }

    private addNewBlock(block: Block, prevBlockPosition: number | null) {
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

    private isPlaceable(block: Block, prevBlockPosition: number): boolean {
        const routes = getBlockRoutes(block, prevBlockPosition, this.grid)
        // return this.generatedBlocks.some(generated => routes.some(route => route === generated.block.position))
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

    private findCollision(): { blocks: Block[], collision: number }[] | null {
        const collisions: { blocks: Block[], collision: number }[] = [];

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

    private generateCollisionBlock(collisionPosition: number, blocks: Block[]) {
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
            console.log(`+++ First Block Available Routes For this type ${blockType} +++`)
            console.log(firstBlockAvailableRoutes)
            console.log(`+++ second Block Available Routes For this type ${blockType} +++`)
            console.log(secondBlockAvailableRoutes)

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

        console.log("COLL BLOCK", blockType, blockRotate, collisionPosition)
        if (blockType === null || blockRotate === null) return;

        this.addCollisionBlock({
            position: collisionPosition,
            type: blockType,
            rotate: blockRotate
        }, blocks)
    }

    private addCollisionBlock(block: Block, prevBlocks: Block[]) {
        const routes = getBlockRoutes(block, null, this.grid)
            .filter(position => prevBlocks.every(block => block.position !== position))
        this.generatedBlocks.push({
            block,
            routes
        })
    }

    public generate() {
        this.generateFirstBlock();
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 1");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 2");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 3");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 4");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 5");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 6");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 7");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 8");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 9");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 10");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 11");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 12");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 13");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 14");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 15");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 16");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 17");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 18");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 19");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 20");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 21");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 22");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 23");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 24");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 25");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 26");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 27");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 28");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 29");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 30");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 31");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 32");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 33");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 34");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 35");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }
        if (this.shouldGenerate()) {
            this.generateNewBlock();
            const collisions = this.findCollision();
            if (collisions && collisions.length > 0) {
                console.log("COLLISION DETECTED", collisions, "INDEX 36");
                collisions.forEach(collision => {
                    this.generateCollisionBlock(collision.collision, collision.blocks);
                })

            }
        }




        // this.generateNewBlock();

        // while (this.shouldGenerate()) {
        //     this.generateNewBlock();
        //     const collisions = this.findCollision()
        //     if (collisions && collisions.length > 0) console.log("COLLISION -", collisions, "- ON -", i - 1)

        //     if (collisions && collisions.length >= 1) {
        //         this.generateCollisionBlock(collisions[0].collision, collisions[0].blocks);
        //     }
        // }
    }

    public getBlocks() {
        const blocks: Record<number, Block> = {};
        this.generatedBlocks.forEach((generated, index) => {
            generated.block["index"] = index;
            blocks[generated.block.position] = generated.block

        })
        return blocks
    }

}

