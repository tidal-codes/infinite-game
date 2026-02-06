import type { BlockRotate, BlockType, RotateBaseOnPrevBlockType } from "../@types";

const RULES = {
    "TOP-LEFT": {
        "C": {
            rotates: [1, 2]
        },
        "I": {
            rotates: []
        },
        "V": {
            rotates: []
        },
        "J": {
            rotates: [1]
        }
    },
    "BOTTOM-LEFT": {
        "C": {
            rotates: [0, 1]
        },
        "I": {
            rotates: []
        },
        "V": {
            rotates: []
        },
        "J": {
            rotates: [0]
        }
    },
    "TOP-RIGHT": {
        "C": {
            rotates: [2, 3]
        },
        "I": {
            rotates: []
        },
        "V": {
            rotates: []
        },
        "J": {
            rotates: [2]
        }
    },
    "BOTTOM-RIGHT": {
        "C": {
            rotates: [0, 3]
        },
        "I": {
            rotates: []
        },
        "V": {
            rotates: []
        },
        "J": {
            rotates: [3]
        }
    },
    "TOP": {
        "C": {
            rotates: [1, 2, 3]
        },
        "I": {
            rotates: [1, 3]
        },
        "V": {
            rotates: [2]
        },
        "J": {
            rotates: [1, 2]
        }
    },
    "LEFT": {
        "C": {
            rotates: [0, 1, 2]
        },
        "I": {
            rotates: [0, 2]
        },
        "V": {
            rotates: [1]
        },
        "J": {
            rotates: [0, 1]
        }
    },
    "RIGHT": {
        "C": {
            rotates: [0, 2, 3]
        },
        "I": {
            rotates: [0, 2]
        },
        "V": {
            rotates: [3]
        },
        "J": {
            rotates: [2, 3]
        }
    },
    "BOTTOM": {
        "C": {
            rotates: [0, 1, 3]
        },
        "I": {
            rotates: [1, 3]
        },
        "V": {
            rotates: [0]
        },
        "J": {
            rotates: [0, 3]
        }
    }
} as const

export const NEXT_BLOCK = {
    "C": {
        0: (position: number, sqrt: number) => [position - sqrt],
        1: (position: number) => [position + 1],
        2: (position: number, sqrt: number) => [position + sqrt],
        3: (position: number) => [position - 1]
    },
    "I": {
        0: (position: number, sqrt: number) => [position - sqrt, position + sqrt],
        1: (position: number) => [position + 1, position - 1],
        2: (position: number, sqrt: number) => [position - sqrt, position + sqrt],
        3: (position: number) => [position - 1, position + 1]
    },
    "V": {
        0: (position: number, sqrt: number) => [position + 1, position - 1, position - sqrt],
        1: (position: number, sqrt: number) => [position + sqrt, position - sqrt, position + 1],
        2: (position: number, sqrt: number) => [position + 1, position - 1, position + sqrt],
        3: (position: number, sqrt: number) => [position + sqrt, position - sqrt, position - 1],
    },
    "J": {
        0: (position: number, sqrt: number) => [position - sqrt, position + 1],
        1: (position: number, sqrt: number) => [position + sqrt, position + 1],
        2: (position: number, sqrt: number) => [position + sqrt, position - 1],
        3: (position: number, sqrt: number) => [position - sqrt, position - 1],
    }
} as const

export default RULES;


export const ROTATES_BASE_ON_PREV_BLOCK = {
    "C": {
        0: {
            "C": [2],
            "I": [0],
            "J": [1, 2],
            "V": [1, 2, 3],
        },
        1: {
            "C": [3],
            "I": [1],
            "J": [2, 3],
            "V": [0, 2, 3],
        },
        2: {
            "C": [0],
            "I": [0],
            "J": [0, 3],
            "V": [0, 1, 3],
        },
        3: {
            "C": [1],
            "I": [1],
            "J": [0, 1],
            "V": [0, 1, 2],
        },
    },
    "I": {
        0: {
            "C": {
                "BOTTOM": [0],
                "TOP": [2]
            },
            "I": {
                "BOTTOM": [0],
                "TOP": [0]
            },
            "J": {
                "BOTTOM": [0, 3],
                "TOP": [1, 2]
            },
            "V": {
                "BOTTOM": [0, 1, 3],
                "TOP": [1, 2, 3]
            },
        },
        1: {
            "C": {
                "LEFT": [1],
                "RIGHT": [3]
            },
            "I": {
                "LEFT": [1],
                "RIGHT": [1]
            },
            "J": {
                "LEFT": [0, 1],
                "RIGHT": [2, 3]
            },
            "V": {
                "LEFT": [0, 1, 2],
                "RIGHT": [0, 2, 3]
            },
        },
        2: {
            "C": {
                "BOTTOM": [0],
                "TOP": [2]
            },
            "I": {
                "BOTTOM": [0],
                "TOP": [0]
            },
            "J": {
                "BOTTOM": [0, 3],
                "TOP": [1, 2]
            },
            "V": {
                "BOTTOM": [0, 1, 3],
                "TOP": [1, 2, 3]
            },
        },
        3: {
            "C": {
                "LEFT": [1],
                "RIGHT": [3]
            },
            "I": {
                "LEFT": [1],
                "RIGHT": [1]
            },
            "J": {
                "LEFT": [0, 1],
                "RIGHT": [2, 3]
            },
            "V": {
                "LEFT": [0, 1, 2],
                "RIGHT": [0, 2, 3]
            },
        },
    },
    "J": {
        0: {
            "C": {
                "TOP": [2],
                "RIGHT": [3]
            },
            "I": {
                "TOP": [0],
                "RIGHT": [1]
            },
            "J": {
                "TOP": [1, 2],
                "RIGHT": [2, 3]
            },
            "V": {
                "TOP": [1, 2, 3],
                "RIGHT": [0, 2, 3]
            },
        },
        1: {
            "C": {
                "BOTTOM": [0],
                "RIGHT": [3]

            },
            "I": {
                "BOTTOM": [0],
                "RIGHT": [1]
            },
            "J": {
                "BOTTOM": [0, 3],
                "RIGHT": [2, 3]
            },
            "V": {
                "BOTTOM": [0, 1, 3],
                "RIGHT": [0, 2, 3]
            },
        },
        2: {
            "C": {
                "BOTTOM": [0],
                "LEFT": [1]
            },
            "I": {
                "BOTTOM": [0],
                "LEFT": [1]
            },
            "J": {
                "BOTTOM": [0, 3],
                "LEFT": [0, 1]
            },
            "V": {
                "BOTTOM": [0, 1, 3],
                "LEFT": [0, 1, 2]
            },
        },
        3: {
            "C": {
                "LEFT": [1],
                "TOP": [2]
            },
            "I": {
                "LEFT": [1],
                "TOP": [0]
            },
            "J": {
                "LEFT": [0, 1],
                "TOP": [1, 2]
            },
            "V": {
                "LEFT": [0, 1, 2],
                "TOP": [1, 2, 3]
            },
        },
    },
    "V": {
        0: {
            "C": {
                "TOP": [2],
                "LEFT": [1],
                "RIGHT": [3]
            },
            "I": {
                "TOP": [0],
                "LEFT": [1],
                "RIGHT": [1]
            },
            "J": {
                "TOP": [1, 2],
                "LEFT": [0, 1],
                "RIGHT": [2, 3]
            },
            "V": {
                "TOP": [1, 2, 3],
                "LEFT": [0, 1, 2],
                "RIGHT": [0, 2, 3]
            },
        },
        1: {
            "C": {
                "BOTTOM": [0],
                "RIGHT": [3],
                "TOP": [2]
            },
            "I": {
                "BOTTOM": [0],
                "RIGHT": [1],
                "TOP": [0]
            },
            "J": {
                "BOTTOM": [0, 3],
                "RIGHT": [2, 3],
                "TOP": [1, 2]
            },
            "V": {
                "BOTTOM": [0, 1, 3],
                "RIGHT": [0, 2, 3],
                "TOP": [1, 2, 3]
            },
        },
        2: {
            "C": {
                "BOTTOM": [0],
                "LEFT": [1],
                "RIGHT": [3]
            },
            "I": {
                "BOTTOM": [0],
                "LEFT": [1],
                "RIGHT": [1]
            },
            "J": {
                "BOTTOM": [0, 3],
                "LEFT": [0, 1],
                "RIGHT": [2, 3]
            },
            "V": {
                "BOTTOM": [0, 1, 3],
                "LEFT": [0, 1, 2],
                "RIGHT": [0, 2, 3]
            },
        },
        3: {
            "C": {
                "BOTTOM": [0],
                "LEFT": [1],
                "TOP": [2]
            },
            "I": {
                "BOTTOM": [0],
                "LEFT": [1],
                "TOP": [0]
            },
            "J": {
                "BOTTOM": [0, 3],
                "LEFT": [0, 1],
                "TOP": [1, 2]
            },
            "V": {
                "BOTTOM": [0, 1, 3],
                "LEFT": [0, 1, 2],
                "TOP": [1, 2, 3]
            },
        },
    }
} as const satisfies RotateBaseOnPrevBlockType;
