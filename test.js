var blocks = [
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
];
function findCollision() {
    var collisions = [];
    blocks.forEach(function (block, i) {
        if (!blocks[i + 1])
            return;
        var _loop_1 = function (index) {
            block.routes.forEach(function (route) {
                if (blocks[index].routes.includes(route)) {
                    collisions.push({
                        collision: route,
                        blocks: [
                            block.block,
                            blocks[index].block
                        ]
                    });
                    removeRouteFromAll(route);
                }
            });
        };
        for (var index = i + 1; index < blocks.length; index++) {
            _loop_1(index);
        }
    });
    return collisions;
}
function removeRouteFromAll(route) {
    blocks.forEach(function (block) {
        block.routes = block.routes.filter(function (num) { return num !== route; });
    });
}
console.log(findCollision());
console.log(blocks);
