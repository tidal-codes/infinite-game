var generatedItems = [
    {
        block: {
            position: 2
        }
    },
    {
        block: {
            position: 12
        }
    },
    {
        block: {
            position: 24
        }
    },
    {
        block: {
            position: 33
        }
    },
    {
        block: {
            position: 9
        }
    },
];
var grid = 36;
var allBlocks = Array.from({ length: grid }, function (_, i) { return i; });
console.log(allBlocks.filter(function (position) { return generatedItems.every(function (generated) { return generated.block.position !== position; }); }));
