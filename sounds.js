// Which audio file (audio/<name>.mp3) each tile and word part plays. null = silent letter.
const SOUND_DATA = {
 "words": {
  "cat": {
   "chunks": [
    [
     "c",
     "k"
    ],
    [
     "at",
     "at"
    ]
   ],
   "each": [
    [
     "c",
     "k"
    ],
    [
     "a",
     "a-short"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  "sun": {
   "chunks": [
    [
     "s",
     "s"
    ],
    [
     "un",
     "un"
    ]
   ],
   "each": [
    [
     "s",
     "s"
    ],
    [
     "u",
     "u-short"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  "pig": {
   "chunks": [
    [
     "p",
     "p"
    ],
    [
     "ig",
     "ig"
    ]
   ],
   "each": [
    [
     "p",
     "p"
    ],
    [
     "i",
     "i-short"
    ],
    [
     "g",
     "g"
    ]
   ]
  },
  "bed": {
   "chunks": [
    [
     "b",
     "b"
    ],
    [
     "ed",
     "ed"
    ]
   ],
   "each": [
    [
     "b",
     "b"
    ],
    [
     "e",
     "e-short"
    ],
    [
     "d",
     "d"
    ]
   ]
  },
  "dog": {
   "chunks": [
    [
     "d",
     "d"
    ],
    [
     "og",
     "og"
    ]
   ],
   "each": [
    [
     "d",
     "d"
    ],
    [
     "o",
     "aw"
    ],
    [
     "g",
     "g"
    ]
   ]
  },
  "map": {
   "chunks": [
    [
     "m",
     "m"
    ],
    [
     "ap",
     "ap"
    ]
   ],
   "each": [
    [
     "m",
     "m"
    ],
    [
     "a",
     "a-short"
    ],
    [
     "p",
     "p"
    ]
   ]
  },
  "ship": {
   "chunks": [
    [
     "sh",
     "sh"
    ],
    [
     "ip",
     "ip"
    ]
   ],
   "each": [
    [
     "sh",
     "sh"
    ],
    [
     "i",
     "i-short"
    ],
    [
     "p",
     "p"
    ]
   ]
  },
  "duck": {
   "chunks": [
    [
     "d",
     "d"
    ],
    [
     "uck",
     "uck"
    ]
   ],
   "each": [
    [
     "d",
     "d"
    ],
    [
     "u",
     "u-short"
    ],
    [
     "ck",
     "k"
    ]
   ]
  },
  "rain": {
   "chunks": [
    [
     "r",
     "r"
    ],
    [
     "ain",
     "ain"
    ]
   ],
   "each": [
    [
     "r",
     "r"
    ],
    [
     "ai",
     "a-long"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  "boat": {
   "chunks": [
    [
     "b",
     "b"
    ],
    [
     "oat",
     "oat"
    ]
   ],
   "each": [
    [
     "b",
     "b"
    ],
    [
     "oa",
     "o-long"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  "cake": {
   "chunks": [
    [
     "c",
     "k"
    ],
    [
     "ake",
     "ake"
    ]
   ],
   "each": [
    [
     "c",
     "k"
    ],
    [
     "a",
     "a-long"
    ],
    [
     "k",
     "k"
    ],
    [
     "e",
     null
    ]
   ]
  },
  "ring": {
   "chunks": [
    [
     "r",
     "r"
    ],
    [
     "ing",
     "ing"
    ]
   ],
   "each": [
    [
     "r",
     "r"
    ],
    [
     "i",
     "i-short"
    ],
    [
     "ng",
     "ng"
    ]
   ]
  },
  "coin": {
   "chunks": [
    [
     "c",
     "k"
    ],
    [
     "oin",
     "oin"
    ]
   ],
   "each": [
    [
     "c",
     "k"
    ],
    [
     "oi",
     "oi"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  "cloud": {
   "chunks": [
    [
     "c",
     "k"
    ],
    [
     "l",
     "l"
    ],
    [
     "oud",
     "oud"
    ]
   ],
   "each": [
    [
     "c",
     "k"
    ],
    [
     "l",
     "l"
    ],
    [
     "ou",
     "ow"
    ],
    [
     "d",
     "d"
    ]
   ]
  },
  "night": {
   "chunks": [
    [
     "n",
     "n"
    ],
    [
     "ight",
     "ight"
    ]
   ],
   "each": [
    [
     "n",
     "n"
    ],
    [
     "igh",
     "i-long"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  "unlock": {
   "chunks": [
    [
     "un",
     "un"
    ],
    [
     "lock",
     "lock"
    ]
   ],
   "each": [
    [
     "u",
     "u-short"
    ],
    [
     "n",
     "n"
    ],
    [
     "l",
     "l"
    ],
    [
     "o",
     "o-short"
    ],
    [
     "ck",
     "k"
    ]
   ]
  },
  "helpful": {
   "chunks": [
    [
     "help",
     "help"
    ],
    [
     "ful",
     "ful"
    ]
   ],
   "each": [
    [
     "h",
     "h"
    ],
    [
     "e",
     "e-short"
    ],
    [
     "l",
     "l"
    ],
    [
     "p",
     "p"
    ],
    [
     "f",
     "f"
    ],
    [
     "u",
     "a-schwa"
    ],
    [
     "l",
     "l"
    ]
   ]
  },
  "rainbow": {
   "chunks": [
    [
     "rain",
     "rain"
    ],
    [
     "bow",
     "bow"
    ]
   ],
   "each": [
    [
     "r",
     "r"
    ],
    [
     "ai",
     "a-long"
    ],
    [
     "n",
     "n"
    ],
    [
     "b",
     "b"
    ],
    [
     "ow",
     "o-long"
    ]
   ]
  },
  "preview": {
   "chunks": [
    [
     "pre",
     "pre"
    ],
    [
     "view",
     "view"
    ]
   ],
   "each": null
  },
  "disagree": {
   "chunks": [
    [
     "dis",
     "dis"
    ],
    [
     "a",
     "a-schwa"
    ],
    [
     "gree",
     "gree"
    ]
   ],
   "each": null
  },
  "comfortable": {
   "chunks": [
    [
     "com",
     "com"
    ],
    [
     "fort",
     "fort"
    ],
    [
     "a",
     "a-schwa"
    ],
    [
     "ble",
     "ble"
    ]
   ],
   "each": null
  },
  "information": {
   "chunks": [
    [
     "in",
     "in"
    ],
    [
     "for",
     "for"
    ],
    [
     "ma",
     "ma"
    ],
    [
     "tion",
     "tion"
    ]
   ],
   "each": null
  },
  "enjoyment": {
   "chunks": [
    [
     "en",
     "en"
    ],
    [
     "joy",
     "joy"
    ],
    [
     "ment",
     "ment"
    ]
   ],
   "each": null
  },
  "fantastic": {
   "chunks": [
    [
     "fan",
     "fan"
    ],
    [
     "tas",
     "tas"
    ],
    [
     "tic",
     "tic"
    ]
   ],
   "each": null
  },
  "transportation": {
   "chunks": [
    [
     "trans",
     "trans"
    ],
    [
     "por",
     "por"
    ],
    [
     "ta",
     "ta"
    ],
    [
     "tion",
     "tion"
    ]
   ],
   "each": null
  },
  "telescope": {
   "chunks": [
    [
     "tel",
     "tel"
    ],
    [
     "e",
     "e-schwa"
    ],
    [
     "scope",
     "scope"
    ]
   ],
   "each": null
  },
  "adventurous": {
   "chunks": [
    [
     "ad",
     "ad"
    ],
    [
     "ven",
     "ven"
    ],
    [
     "tur",
     "tur"
    ],
    [
     "ous",
     "ous"
    ]
   ],
   "each": null
  },
  "independent": {
   "chunks": [
    [
     "in",
     "in"
    ],
    [
     "de",
     "de"
    ],
    [
     "pend",
     "pend"
    ],
    [
     "ent",
     "ent"
    ]
   ],
   "each": null
  },
  "underground": {
   "chunks": [
    [
     "un",
     "un"
    ],
    [
     "der",
     "der"
    ],
    [
     "ground",
     "ground"
    ]
   ],
   "each": null
  },
  "curiosity": {
   "chunks": [
    [
     "cu",
     "cu"
    ],
    [
     "ri",
     "ri"
    ],
    [
     "os",
     "os"
    ],
    [
     "i",
     "i-schwa"
    ],
    [
     "ty",
     "ty"
    ]
   ],
   "each": null
  },
  "photosynthesis": {
   "chunks": [
    [
     "pho",
     "fo"
    ],
    [
     "to",
     "toe"
    ],
    [
     "syn",
     "syn"
    ],
    [
     "the",
     "the"
    ],
    [
     "sis",
     "sis"
    ]
   ],
   "each": null
  },
  "responsibility": {
   "chunks": [
    [
     "re",
     "re"
    ],
    [
     "spon",
     "spon"
    ],
    [
     "si",
     "si"
    ],
    [
     "bil",
     "bil"
    ],
    [
     "i",
     "i-schwa"
    ],
    [
     "ty",
     "ty"
    ]
   ],
   "each": null
  },
  "microorganism": {
   "chunks": [
    [
     "mi",
     "my"
    ],
    [
     "cro",
     "cro"
    ],
    [
     "or",
     "or"
    ],
    [
     "gan",
     "gan"
    ],
    [
     "ism",
     "ism"
    ]
   ],
   "each": null
  },
  "autobiography": {
   "chunks": [
    [
     "au",
     "aw"
    ],
    [
     "to",
     "toe"
    ],
    [
     "bi",
     "bi"
    ],
    [
     "og",
     "og"
    ],
    [
     "ra",
     "ra"
    ],
    [
     "phy",
     "phy"
    ]
   ],
   "each": null
  },
  "evaporation": {
   "chunks": [
    [
     "e",
     "e-short-syl"
    ],
    [
     "vap",
     "vap"
    ],
    [
     "o",
     "o-schwa"
    ],
    [
     "ra",
     "ma-ra"
    ],
    [
     "tion",
     "tion"
    ]
   ],
   "each": null
  },
  "characteristic": {
   "chunks": [
    [
     "char",
     "char"
    ],
    [
     "ac",
     "ac"
    ],
    [
     "ter",
     "ter"
    ],
    [
     "is",
     "is"
    ],
    [
     "tic",
     "tic"
    ]
   ],
   "each": null
  }
 },
 "tiles": {
  "sh": "sh",
  "ch": "ch",
  "th": "th",
  "wh": "w",
  "ck": "k",
  "ng": "ng",
  "a_e": "a-long",
  "i_e": "i-long",
  "o_e": "o-long",
  "ee": "ee",
  "ai": "a-long",
  "oa": "o-long",
  "oi": "oi",
  "oy": "oi",
  "ou": "ow",
  "ow": "ow",
  "aw": "aw",
  "ew": "oo",
  "igh": "i-long",
  "ea": "e-short",
  "un-": "un",
  "re-": "re",
  "-ful": "ful",
  "-less": "less",
  "pre-": "pre",
  "dis-": "dis",
  "mis-": "mis",
  "-able": "able",
  "-ness": "ness",
  "-ment": "ment",
  "-tion": "tion",
  "-sion": "sion",
  "inter-": "inter",
  "trans-": "trans",
  "sub-": "sub",
  "tele-": "tele",
  "-ology": "ology",
  "-ous": "ous",
  "-ive": "ive",
  "-ture": "ture",
  "bio": "bio",
  "geo": "geo",
  "photo": "photo",
  "micro-": "micro",
  "auto-": "auto",
  "-graph": "graph",
  "-meter": "meter",
  "-ibility": "ibility",
  "c": "k",
  "a": "a-short",
  "e": "e-short",
  "i": "i-short",
  "o": "o-short",
  "u": "u-short"
 }
};
