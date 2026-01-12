var rootBlocks = [
    {
        block: "T",
        routes: []
    },
    {
        block: "T",
        routes: [3]
    },
    {
        block: "T",
        routes: [1]
    },
    {
        block: "T",
        routes: [4, 2, 5]
    },
];
function getLastActiveRoute() {
    var lastActiveRouteIndex = null;
    rootBlocks.forEach(function (block, index) {
        if (block.routes.length) {
            lastActiveRouteIndex = index;
        }
    });
    if (lastActiveRouteIndex) {
        return rootBlocks[lastActiveRouteIndex].routes.pop();
    }
    return null;
}
console.log(getLastActiveRoute());
console.log("--------------------");
console.log(getLastActiveRoute());
console.log("--------------------");
console.log(getLastActiveRoute());
console.log("--------------------");
console.log("ALL BLOCKS", rootBlocks);
