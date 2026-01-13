var blocks = [
    {
        block: {
            position: 3
        }
    },
    {
        block: {
            position: 2
        }
    },
];
var routes = [0, 2, 1];
console.log(routes.filter(function (route) { return blocks.every(function (block) { return block.block.position !== route; }); }));
