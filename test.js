var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var blocks = [
    {
        block: {
            position: 3
        },
        routes: [1, 3, 7]
    },
    {
        block: {
            position: 2
        },
        routes: [0, 5, 3]
    },
];
var lastIndex = 1;
blocks = blocks.map(function (block, idx) {
    if (lastIndex === idx) {
        return __assign(__assign({}, block), { routes: [] });
    }
    return block;
});
console.log(blocks);
