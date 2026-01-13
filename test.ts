const blocks = [
    {
        "block": {
            "type": "C",
            "rotate": 3,
            "position": 10
        },
        "routes": []
    },
    {
        "block": {
            "type": "I",
            "rotate": 1,
            "position": 9
        },
        "routes": []
    },
    {
        "block": {
            "type": "I",
            "rotate": 3,
            "position": 8
        },
        "routes": []
    },
    {
        "block": {
            "type": "V",
            "rotate": 0,
            "position": 7
        },
        "routes": [
            6
        ]
    },
    {
        "block": {
            "type": "J",
            "rotate": 2,
            "position": 1
        },
        "routes": []
    },
    {
        "block": {
            "type": "J",
            "rotate": 1,
            "position": 0
        },
        "routes": [
            6
        ]
    }
]



function findCollision(): { blocks: { type: string, rotate: number, position: number }[], collision: number }[] | null {
    const collisions: { blocks: { type: string, rotate: number, position: number }[], collision: number }[] = [];
    blocks.forEach((block, i) => {
        if (!blocks[i + 1]) return;
        for (let index = i + 1; index < blocks.length; index++) {
            block.routes.forEach(route => {
                if (blocks[index].routes.includes(route)) {
                    collisions.push({
                        collision: route,
                        blocks: [
                            block.block,
                            blocks[index].block
                        ]
                    })
                    removeRouteFromAll(route);
                }
            })
        }
    })
    return collisions;
}

function removeRouteFromAll(route: number) {
    blocks.forEach(block => {
        block.routes = block.routes.filter(num => num !== route)
    })
}

console.log(findCollision())
console.log(blocks)
