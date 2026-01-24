const generatedItems = [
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
const grid = 36;
const allBlocks = Array.from({ length: grid }, (_, i) => i);
console.log(allBlocks.filter(position => generatedItems.every(generated => generated.block.position !== position)));