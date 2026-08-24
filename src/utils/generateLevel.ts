import type { Block, BlockRotate, BlockType, Corner, CornerType, Level, Side, SideType } from "../@types";
import RULES, { NEXT_BLOCK, ROTATES_BASE_ON_PREV_BLOCK } from "./rules";

// ============================================================================
// Constants
// ============================================================================

/** Total number of cells on the board. Must be a perfect square. */
const GRID_SIZE = 36;
/** Side length of the board (e.g. 6 for a 6x6 grid). Computed once. */
const GRID_DIMENSION = Math.sqrt(GRID_SIZE);

/** Below this many empty cells left, stop starting new islands. */
const MIN_POSITIONS_FOR_NEW_ISLAND = 15;

/** Attempt budgets for randomized placement search before giving up. */
const MAX_PLACEMENT_ATTEMPTS = 200;
const MAX_COLLISION_ATTEMPTS = 600;

const ALL_ROTATES: readonly BlockRotate[] = [0, 1, 2, 3];


const BLOCK_TYPE_WEIGHTS: readonly [BlockType, number][] = [
    ["I", 0.25],
    ["J", 0.35],
    ["V", 0.35],
    ["C", 0.05],
];

// ============================================================================
// Geometry helpers 
// ============================================================================

function getCorners(): Record<CornerType, Corner> {
    return {
        "TOP-LEFT": { type: "TOP-LEFT", position: 0 },
        "TOP-RIGHT": { type: "TOP-RIGHT", position: GRID_DIMENSION - 1 },
        "BOTTOM-LEFT": { type: "BOTTOM-LEFT", position: GRID_SIZE - GRID_DIMENSION },
        "BOTTOM-RIGHT": { type: "BOTTOM-RIGHT", position: GRID_SIZE - 1 },
    };
}

function getSideWalls(): readonly Side[] {
    const corners = getCorners();
    const sides: Side[] = [];

    for (let pos = corners["TOP-LEFT"].position + 1; pos <= corners["TOP-RIGHT"].position - 1; pos++) {
        sides.push({ type: "TOP", position: pos });
    }
    for (let pos = corners["BOTTOM-LEFT"].position + 1; pos <= corners["BOTTOM-RIGHT"].position - 1; pos++) {
        sides.push({ type: "BOTTOM", position: pos });
    }
    for (let pos = corners["TOP-LEFT"].position + GRID_DIMENSION; pos < corners["BOTTOM-LEFT"].position; pos += GRID_DIMENSION) {
        sides.push({ type: "LEFT", position: pos });
    }
    for (let pos = corners["TOP-RIGHT"].position + GRID_DIMENSION; pos < corners["BOTTOM-RIGHT"].position; pos += GRID_DIMENSION) {
        sides.push({ type: "RIGHT", position: pos });
    }

    return sides;
}

function getWhichSideIs(otherPosition: number, currentPosition: number): SideType | undefined {
    const currentRow = Math.floor(currentPosition / GRID_DIMENSION);
    const otherRow = Math.floor(otherPosition / GRID_DIMENSION);
    const sameRow = currentRow === otherRow;

    if (sameRow && currentPosition - 1 === otherPosition) return "RIGHT";
    if (sameRow && currentPosition + 1 === otherPosition) return "LEFT";
    if (currentPosition + GRID_DIMENSION === otherPosition) return "TOP";
    if (currentPosition - GRID_DIMENSION === otherPosition) return "BOTTOM";
    return undefined;
}

function isValidGridRoute(fromPosition: number, route: number): boolean {
    if (route < 0 || route >= GRID_SIZE) return false;

    const columnDelta = route - fromPosition;
    const rowDelta = Math.floor(route / GRID_DIMENSION) - Math.floor(fromPosition / GRID_DIMENSION);

    if (Math.abs(columnDelta) === 1) return rowDelta === 0;
    if (Math.abs(columnDelta) === GRID_DIMENSION) return true;
    return false;
}


function getBlockRoutes(block: Block, excludePositions: readonly number[] = []): number[] {
    const routes = NEXT_BLOCK[block.type][block.rotate](block.position, GRID_DIMENSION);
    if (excludePositions.length === 0) return [...routes];
    return routes.filter(position => !excludePositions.includes(position));
}

// ============================================================================
// Randomization helpers 
// ============================================================================

function getRandomBlockType(): BlockType {
    const roll = Math.random();
    let cumulative = 0;
    for (const [type, weight] of BLOCK_TYPE_WEIGHTS) {
        cumulative += weight;
        if (roll < cumulative) return type;
    }
    // Unreachable given weights sum to 1; keeps the return type sound.
    return BLOCK_TYPE_WEIGHTS[BLOCK_TYPE_WEIGHTS.length - 1][0];
}

function getRandomPosition(availablePositions: readonly number[]): number {
    const index = Math.floor(Math.random() * availablePositions.length);
    return availablePositions[index];
}


function getRandomRotate(): BlockRotate {
    return Math.floor(Math.random() * 4) as BlockRotate;
}

function getRotate(availableRotates: BlockRotate[] | null): BlockRotate | null {
    if (!availableRotates?.length) return null;
    return availableRotates[Math.floor(Math.random() * availableRotates.length)];
}

// ============================================================================
// Rule-checking helpers (pure)
// ============================================================================

function availableRotatesOnSides(type: BlockType, position: number): BlockRotate[] | null {
    const wallsAndCorners = [...Object.values(getCorners()), ...getSideWalls()];
    const matchedWall = wallsAndCorners.find(wall => wall.position === position);
    if (!matchedWall) return null;

    const allowedRotates = RULES[matchedWall.type][type].rotates;
    return [...allowedRotates];
}


function availableRotatesPreviousBase(
    type: BlockType,
    previousBlockDetails: Block,
    position: number
): BlockRotate[] {
    const sideOfPrevBlock = getWhichSideIs(previousBlockDetails.position, position);
    if (!sideOfPrevBlock) return [];

    const rulesForPrevBlock = ROTATES_BASE_ON_PREV_BLOCK[previousBlockDetails.type][previousBlockDetails.rotate];

    if (previousBlockDetails.type === "C") {
        // C has no directional variants — keyed directly by candidate type.
        return [...(rulesForPrevBlock as Record<BlockType, readonly BlockRotate[]>)[type]];
    }

    const rulesForSide = (
        rulesForPrevBlock as Record<BlockType, Partial<Record<SideType, readonly BlockRotate[]>>>
    )[type][sideOfPrevBlock];
    return rulesForSide ? [...rulesForSide] : [];
}

interface CheckForRulesProps {
    type: BlockType;
    position: number;
    previousBlockDetails?: Block;
}


function mergeArrays(
    wallConstraint: BlockRotate[] | null,
    prevBlockConstraint: BlockRotate[] | null
): BlockRotate[] {
    if (wallConstraint === null && prevBlockConstraint === null) return [...ALL_ROTATES];
    if (wallConstraint === null) return prevBlockConstraint!;
    if (prevBlockConstraint === null) return wallConstraint;
    return wallConstraint.filter(rotate => prevBlockConstraint.includes(rotate));
}

function checkForRules({ position, type, previousBlockDetails }: CheckForRulesProps): BlockRotate[] {
    const wallConstraint = availableRotatesOnSides(type, position);
    const prevBlockConstraint = previousBlockDetails
        ? availableRotatesPreviousBase(type, previousBlockDetails, position)
        : null;
    return mergeArrays(wallConstraint, prevBlockConstraint);
}


function mergeCollisionArrays(a: BlockRotate[], b: BlockRotate[]): BlockRotate[] {
    if (a.length === 0 || b.length === 0) return [];
    return a.filter(rotate => b.includes(rotate));
}

// ============================================================================
// Placement search 
// candidate Block or undefined; never mutate anything)
// ============================================================================

interface GeneratedBlock {
    block: Block;
    routes: number[];
}

function isPlaceable(
    candidate: Block,
    excludePositions: readonly number[],
    cells: ReadonlyMap<number, GeneratedBlock>
): boolean {
    const routes = getBlockRoutes(candidate, excludePositions);
    return routes.every(route => isValidGridRoute(candidate.position, route) && !cells.has(route));
}


function findFirstBlockPlacement(
    availablePositions: readonly number[],
    cells: ReadonlyMap<number, GeneratedBlock>
): Block | undefined {
    const type: BlockType = "C";

    for (let attempt = 0; attempt < MAX_PLACEMENT_ATTEMPTS; attempt++) {
        const position = getRandomPosition(availablePositions);
        const rotate = getRotate(checkForRules({ position, type }));
        if (rotate === null) continue;

        const candidate: Block = { type, rotate, position };
        if (isPlaceable(candidate, [], cells)) return candidate;
    }

    return undefined;
}


function findNextBlockPlacement(
    workPosition: number,
    prevBlock: Block,
    cells: ReadonlyMap<number, GeneratedBlock>
): Block | undefined {
    for (let attempt = 0; attempt < MAX_PLACEMENT_ATTEMPTS; attempt++) {
        const type = getRandomBlockType();
        const rotate = getRotate(checkForRules({ position: workPosition, type, previousBlockDetails: prevBlock }));
        if (rotate === null) continue;

        const candidate: Block = { type, rotate, position: workPosition };
        if (isPlaceable(candidate, [prevBlock.position], cells)) return candidate;
    }

    return undefined;
}

interface Collision {
    position: number;

    blocks: Block[];
}

function findCollisions(
    newBlock: Block,
    newBlockRoutes: readonly number[],
    cells: ReadonlyMap<number, GeneratedBlock>
): Collision[] {
    const collisions: Collision[] = [];

    for (const route of newBlockRoutes) {
        const collidingBlocks: Block[] = [];
        for (const cell of cells.values()) {
            if (cell.routes.includes(route)) collidingBlocks.push(cell.block);
        }
        if (collidingBlocks.length > 0) {
            collisions.push({ position: route, blocks: [newBlock, ...collidingBlocks] });
        }
    }

    return collisions;
}

function isCollisionBlockPlaceable(
    candidate: Block,
    connectingBlocks: readonly Block[],
    cells: ReadonlyMap<number, GeneratedBlock>
): boolean {
    const connectingPositions = connectingBlocks.map(b => b.position);
    return isPlaceable(candidate, connectingPositions, cells);
}

function findCollisionBlockPlacement(
    position: number,
    connectingBlocks: readonly Block[],
    cells: ReadonlyMap<number, GeneratedBlock>
): Block | undefined {
    for (let attempt = 0; attempt < MAX_COLLISION_ATTEMPTS; attempt++) {
        const type = getRandomBlockType();

        const allowedRotates = connectingBlocks
            .map(prevBlock => checkForRules({ position, type, previousBlockDetails: prevBlock }))
            .reduce((intersection, rotates) => mergeCollisionArrays(intersection, rotates));

        const rotate = getRotate(allowedRotates);
        if (rotate === null) continue;

        const candidate: Block = { type, rotate, position };
        if (isCollisionBlockPlaceable(candidate, connectingBlocks, cells)) return candidate;
    }

    return undefined;
}

// ============================================================================
// LevelGenerator. Orchestrates the pure functions
// above against a Map<position, GeneratedBlock> and produces a Level.
// ============================================================================

export default class LevelGenerator {

    private readonly cells = new Map<number, GeneratedBlock>();

    public generate(): Level {
        while (this.getAvailablePositions().length > MIN_POSITIONS_FOR_NEW_ISLAND) {
            this.growNewIsland();
        }
        return this.toLevel();
    }

    // ---- Orchestration ----

    private growNewIsland(): void {
        const firstBlock = findFirstBlockPlacement(this.getAvailablePositions(), this.cells);
        if (!firstBlock) return; // couldn't find a valid start this round; outer loop will retry

        this.placeBlockWithCollisionResolution(firstBlock, []);

        while (this.hasOpenRoutes()) {
            const active = this.findLastBlockWithOpenRoute();
            if (!active) break;

            const workPosition = active.routes[active.routes.length - 1];
            if (this.isPositionFilled(workPosition)) {
                // Defensive: shouldn't happen since filled positions are
                // pruned from routes by removeRoutes()
                this.removeRoutes([workPosition]);
                continue;
            }

            const newBlock = findNextBlockPlacement(workPosition, active.block, this.cells);
            if (!newBlock) break; // this island stops growing here

            this.placeBlockWithCollisionResolution(newBlock, [active.block]);
        }
    }

    private placeBlockWithCollisionResolution(block: Block, connectedTo: readonly Block[]): void {
        interface PendingPlacement {
            block: Block;
            connectedTo: readonly Block[];
        }

        const queue: PendingPlacement[] = [{ block, connectedTo }];
        const resolved: PendingPlacement[] = [];

        while (queue.length > 0) {
            const current = queue.shift()!;
            resolved.push(current);

            const excludePositions = current.connectedTo.map(b => b.position);
            const openRoutes = getBlockRoutes(current.block, excludePositions);
            const collisions = findCollisions(current.block, openRoutes, this.cells);

            for (const collision of collisions) {
                if (this.cells.has(collision.position)) continue; // already filled somehow — skip defensively

                const collisionBlock = findCollisionBlockPlacement(collision.position, collision.blocks, this.cells);
                if (!collisionBlock) continue; // this collision is unresolved; others still proceed

                queue.push({ block: collisionBlock, connectedTo: collision.blocks });
            }
        }

        for (const placement of resolved) {
            this.addBlock(placement.block, placement.connectedTo.map(b => b.position));
        }
        this.removeRoutes(resolved.map(p => p.block.position));
    }

    private addBlock(block: Block, excludePositions: readonly number[]): void {
        this.cells.set(block.position, { block, routes: getBlockRoutes(block, excludePositions) });
    }

    // ---- State-access helpers ----

    private getAvailablePositions(): number[] {
        const available: number[] = [];
        for (let position = 0; position < GRID_SIZE; position++) {
            if (!this.cells.has(position)) available.push(position);
        }
        return available;
    }

    private isPositionFilled(position: number): boolean {
        return this.cells.has(position);
    }

    private removeRoutes(positions: readonly number[]): void {
        if (positions.length === 0) return;
        const toRemove = new Set(positions);
        for (const cell of this.cells.values()) {
            cell.routes = cell.routes.filter(route => !toRemove.has(route));
        }
    }

    private hasOpenRoutes(): boolean {
        for (const cell of this.cells.values()) {
            if (cell.routes.length > 0) return true;
        }
        return false;
    }

    private findLastBlockWithOpenRoute(): GeneratedBlock | undefined {
        let result: GeneratedBlock | undefined;
        for (const cell of this.cells.values()) {
            if (cell.routes.length > 0) result = cell;
        }
        return result;
    }

    // ---- Final output ----

    private toLevel(): Level {
        const initial: Record<number, Block> = {};
        const winState: { position: number; rotate: BlockRotate }[] = [];

        for (const { block } of this.cells.values()) {
            winState.push({ position: block.position, rotate: block.rotate });
            initial[block.position] = { ...block, rotate: getRandomRotate() };
        }

        return { initial, winState };
    }
}
