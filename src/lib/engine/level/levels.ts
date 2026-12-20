import type { LevelData } from "../global/types";

export const LEVELS: LevelData[] = [
    {
        "title": "together",
        "board": [
            [
            0,
            0,
            0,
            0,
            0,
            0,
            0
            ],
            [
            1,
            1,
            2,
            1,
            4,
            1,
            1
            ],
            [
            0,
            0,
            0,
            0,
            0,
            0,
            0
            ]
        ],
        "a": {
            "x": 0,
            "y": 1
        },
        "b": {
            "x": 6,
            "y": 1
        },
        "carrots": [],
        "fears": [],
        "materials": {
            "bridges": 0,
            "walls": 0
        },
        "dialogue": "click and drag the bunnies to move them. reunite them!"
    },
    {
        "title": "carrot",
        "board": [
            [
            1,
            1,
            1,
            1,
            1,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            4,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            1,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            1,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            1,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            1,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            2,
            1,
            1
            ]
        ],
        "a": {
            "x": 0,
            "y": 0
        },
        "b": {
            "x": 6,
            "y": 6
        },
        "carrots": [
            {
            "x": 3,
            "y": 3
            }
        ],
        "fears": [],
        "materials": {
            "bridges": 0,
            "walls": 0
        },
        "dialogue": "you gotta eat all the carrots before reuniting them.."
    },
    {
        "title": "river",
        "board": [
            [
            1,
            1,
            1,
            1,
            1,
            1,
            4
            ],
            [
            1,
            1,
            1,
            5,
            0,
            0,
            0
            ],
            [
            1,
            4,
            0,
            0,
            0,
            1,
            1
            ],
            [
            0,
            0,
            0,
            5,
            1,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            4,
            1,
            1
            ]
        ],
        "a": {
            "x": 0,
            "y": 0
        },
        "b": {
            "x": 6,
            "y": 4
        },
        "carrots": [],
        "fears": [],
        "materials": {
            "bridges": 1,
            "walls": 0
        },
        "dialogue": "use the bridge material to get across water!"
    },
    {
        "title": "bees",
        "board": [
            [
            1,
            1,
            1,
            1,
            1,
            1,
            4
            ],
            [
            1,
            1,
            1,
            1,
            1,
            1,
            1
            ],
            [
            1,
            4,
            1,
            1,
            1,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            1,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            4,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            1,
            1,
            1
            ],
            [
            1,
            1,
            1,
            1,
            1,
            1,
            1
            ]
        ],
        "a": {
            "x": 0,
            "y": 0
        },
        "b": {
            "x": 6,
            "y": 6
        },
        "carrots": [],
        "fears": [
            {
            "type": "bees",
            "pos": {
                "x": 3,
                "y": 3
            }
            }
        ],
        "materials": {
            "bridges": 0,
            "walls": 2
        },
        "dialogue": "wah! the white bunny is afraid of bees. use the walls to your advantage!"
    },
    {
        "title": "bunny block",
        "board": [
            [
            1,
            1,
            0,
            1,
            1
            ],
            [
            2,
            1,
            0,
            2,
            1
            ],
            [
            1,
            1,
            0,
            4,
            1
            ],
            [
            5,
            1,
            0,
            4,
            1
            ],
            [
            1,
            1,
            0,
            4,
            1
            ],
            [
            2,
            1,
            0,
            2,
            1
            ],
            [
            1,
            2,
            0,
            1,
            1
            ]
        ],
        "a": {
            "x": 0,
            "y": 0
        },
        "b": {
            "x": 4,
            "y": 6
        },
        "carrots": [
            {
            "x": 1,
            "y": 6
            }
        ],
        "fears": [
            {
            "type": "bees",
            "pos": {
                "x": 4,
                "y": 3
            }
            }
        ],
        "materials": {
            "bridges": 1,
            "walls": 0
        },
        "dialogue": "bunnies can block each others fears!"
    },
    {
  "title": "the birds and the bees",
  "board": [
    [
      1,
      1,
      1,
      1,
      1,
      4
    ],
    [
      2,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      5,
      1,
      1,
      1
    ],
    [
      1,
      1,
      4,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      4,
      1,
      1,
      1,
      1
    ]
  ],
  "a": {
    "x": 0,
    "y": 0
  },
  "b": {
    "x": 5,
    "y": 5
  },
  "carrots": [],
  "fears": [
    {
      "type": "bird",
      "pos": {
        "x": 1,
        "y": 2
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 4,
        "y": 3
      }
    }
  ],
  "materials": {
    "bridges": 0,
    "walls": 0
  },
  "dialogue": "brown bunny is afraid of birds.. poor bunny"
},
{
  "title": "tomahawk",
  "board": [
    [
      1,
      1,
      1,
      1,
      1,
      4
    ],
    [
      0,
      0,
      0,
      1,
      1,
      1
    ],
    [
      0,
      0,
      0,
      1,
      1,
      1
    ]
  ],
  "a": {
    "x": 1,
    "y": 0
  },
  "b": {
    "x": 0,
    "y": 0
  },
  "carrots": [],
  "fears": [
    {
      "type": "bees",
      "pos": {
        "x": 5,
        "y": 2
      }
    }
  ],
  "materials": {
    "bridges": 0,
    "walls": 0
  },
  "dialogue": "push each other around!"
},
{
  "title": "flower field",
  "board": [
    [
      4,
      1,
      1,
      1,
      1,
      1,
      4,
      2
    ],
    [
      2,
      1,
      1,
      4,
      1,
      1,
      2,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      4,
      1,
      2,
      1,
      1,
      1,
      4
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      2,
      1,
      1,
      4,
      1,
      1
    ],
    [
      4,
      1,
      1,
      1,
      1,
      1,
      1,
      2
    ],
    [
      1,
      1,
      1,
      1,
      4,
      1,
      1,
      4
    ]
  ],
  "a": {
    "x": 0,
    "y": 0
  },
  "b": {
    "x": 7,
    "y": 7
  },
  "carrots": [],
  "fears": [
    {
      "type": "bees",
      "pos": {
        "x": 1,
        "y": 3
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 5,
        "y": 5
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 7,
        "y": 3
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 0,
        "y": 6
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 4,
        "y": 7
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 6,
        "y": 0
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 3,
        "y": 1
      }
    }
  ],
  "materials": {
    "bridges": 0,
    "walls": 1
  },
  "dialogue": "that's a lotta bees wow"
},
{
  "title": "building it",
  "board": [
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    [
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    [
      1,
      0,
      0,
      4,
      1,
      0,
      0,
      1
    ],
    [
      1,
      0,
      0,
      1,
      4,
      0,
      0,
      1
    ],
    [
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    [
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ]
  ],
  "a": {
    "x": 0,
    "y": 0
  },
  "b": {
    "x": 7,
    "y": 7
  },
  "carrots": [
    {
      "x": 0,
      "y": 7
    },
    {
      "x": 7,
      "y": 0
    }
  ],
  "fears": [
    {
      "type": "bees",
      "pos": {
        "x": 3,
        "y": 3
      }
    },
    {
      "type": "bird",
      "pos": {
        "x": 4,
        "y": 4
      }
    }
  ],
  "materials": {
    "bridges": 2,
    "walls": 2
  },
  "dialogue": "you can build walls on bridges you've built!"
},
{
  "title": "birds-eye",
  "board": [
    [
      1,
      1,
      1,
      1,
      2,
      1,
      1,
      1,
      4,
      1,
      1
    ],
    [
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    [
      4,
      0,
      1,
      4,
      1,
      1,
      1,
      1,
      1,
      0,
      1
    ],
    [
      1,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      2
    ],
    [
      1,
      0,
      1,
      0,
      1,
      1,
      2,
      0,
      2,
      0,
      1
    ],
    [
      1,
      0,
      1,
      0,
      1,
      1,
      1,
      0,
      1,
      0,
      1
    ],
    [
      1,
      0,
      1,
      0,
      1,
      2,
      2,
      0,
      1,
      0,
      1
    ],
    [
      1,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      1,
      0,
      2
    ],
    [
      2,
      0,
      1,
      2,
      1,
      1,
      4,
      1,
      2,
      0,
      1
    ],
    [
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    [
      1,
      1,
      4,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ]
  ],
  "a": {
    "x": 4,
    "y": 4
  },
  "b": {
    "x": 2,
    "y": 2
  },
  "carrots": [
    {
      "x": 2,
      "y": 8
    },
    {
      "x": 8,
      "y": 2
    }
  ],
  "fears": [
    {
      "type": "bees",
      "pos": {
        "x": 0,
        "y": 0
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 10,
        "y": 10
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 0,
        "y": 10
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 10,
        "y": 0
      }
    },
    {
      "type": "bird",
      "pos": {
        "x": 5,
        "y": 5
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 0,
        "y": 5
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 10,
        "y": 5
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 5,
        "y": 0
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 5,
        "y": 10
      }
    }
  ],
  "materials": {
    "bridges": 1,
    "walls": 0
  }
},
{
  "title": "better together",
  "board": [
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      0,
      0,
      1,
      0,
      0,
      1,
      1
    ],
    [
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ],
    [
      1,
      0,
      4,
      4,
      2,
      4,
      4,
      0,
      1
    ],
    [
      1,
      0,
      0,
      2,
      2,
      2,
      0,
      0,
      1
    ],
    [
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      1,
      1
    ],
    [
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      0,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ]
  ],
  "a": {
    "x": 0,
    "y": 0
  },
  "b": {
    "x": 8,
    "y": 8
  },
  "carrots": [],
  "fears": [
    {
      "type": "bees",
      "pos": {
        "x": 3,
        "y": 3
      }
    },
    {
      "type": "bees",
      "pos": {
        "x": 5,
        "y": 3
      }
    },
    {
      "type": "bird",
      "pos": {
        "x": 3,
        "y": 4
      }
    },
    {
      "type": "bird",
      "pos": {
        "x": 5,
        "y": 4
      }
    }
  ],
  "materials": {
    "bridges": 1,
    "walls": 1
  },
  "dialogue": "they're better together. right? heh. thats the theme of the jam."
}
];