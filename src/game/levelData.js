// ==========================================
// SUPER ADVENTURE 3D
// СИСТЕМА ИГРОВЫХ МИРОВ И УРОВНЕЙ
// ==========================================

export const WORLDS = [
  {
    id: 1,
    name: "GREEN KINGDOM",
    title: "Зелёное королевство",
    theme: "grass",
    description: "Начни своё приключение в зелёном королевстве.",

    levels: [
      {
        id: "1-1",
        name: "Зелёные холмы",
        type: "grass",
        length: 220,
        difficulty: 1,
        sky: "#78c9ff",
        ground: "#55a832",
        background: "#a8ddff",

        features: [
          "trees",
          "flowers",
          "hills",
          "clouds",
          "water",
          "pipes",
          "bricks",
          "coins",
          "enemies"
        ],

        enemies: ["walker", "turtle"],
        collectibles: ["coin", "mushroom"],
        boss: false
      },

      {
        id: "1-2",
        name: "Лес приключений",
        type: "forest",
        length: 280,
        difficulty: 2,
        sky: "#7bc5ed",
        ground: "#397d35",
        background: "#72a96b",

        features: [
          "giantTrees",
          "mushrooms",
          "forestFlowers",
          "waterfall",
          "woodenPlatforms",
          "hiddenBlocks"
        ],

        enemies: ["walker", "turtle", "flying"],
        collectibles: ["coin", "mushroom", "star"],
        boss: false
      },

      {
        id: "1-3",
        name: "Тайные пещеры",
        type: "cave",
        length: 260,
        difficulty: 3,
        sky: "#252b43",
        ground: "#66516b",
        background: "#34334d",

        features: [
          "crystals",
          "undergroundWater",
          "stonePlatforms",
          "goldenBlocks",
          "hiddenRooms"
        ],

        enemies: ["walker", "bat", "turtle"],
        collectibles: ["coin", "crystal", "mushroom"],
        boss: false
      },

      {
        id: "1-4",
        name: "Замок тёмного короля",
        type: "castle",
        length: 300,
        difficulty: 4,
        sky: "#4a334c",
        ground: "#4c3b42",
        background: "#382b3d",

        features: [
          "castle",
          "lava",
          "fireTraps",
          "stoneBridges",
          "movingPlatforms"
        ],

        enemies: ["walker", "flying", "fireEnemy"],
        collectibles: ["coin", "star"],
        boss: true
      }
    ]
  },

  {
    id: 2,
    name: "DESERT KINGDOM",
    title: "Пустынное королевство",
    theme: "desert",
    description: "Путешествие по древним пескам.",

    levels: [
      {
        id: "2-1",
        name: "Золотые дюны",
        type: "desert",
        length: 250,
        difficulty: 2
      },
      {
        id: "2-2",
        name: "Древний храм",
        type: "temple",
        length: 280,
        difficulty: 3
      },
      {
        id: "2-3",
        name: "Подземелье фараона",
        type: "dungeon",
        length: 300,
        difficulty: 4
      },
      {
        id: "2-4",
        name: "Пирамида короля",
        type: "pyramid",
        length: 320,
        difficulty: 5,
        boss: true
      }
    ]
  },

  {
    id: 3,
    name: "ICE KINGDOM",
    title: "Ледяное королевство",
    theme: "ice",
    description: "Мир вечного снега и льда.",

    levels: [
      {
        id: "3-1",
        name: "Снежные горы",
        type: "snow",
        length: 250,
        difficulty: 3
      },
      {
        id: "3-2",
        name: "Ледяные пещеры",
        type: "iceCave",
        length: 280,
        difficulty: 4
      },
      {
        id: "3-3",
        name: "Замёрзшее озеро",
        type: "frozenLake",
        length: 300,
        difficulty: 5
      },
      {
        id: "3-4",
        name: "Дворец ледяного короля",
        type: "iceCastle",
        length: 350,
        difficulty: 6,
        boss: true
      }
    ]
  },

  {
    id: 4,
    name: "VOLCANO KINGDOM",
    title: "Огненное королевство",
    theme: "lava",
    description: "Самое опасное путешествие.",

    levels: [
      {
        id: "4-1",
        name: "Долина вулканов",
        type: "volcano",
        length: 280,
        difficulty: 4
      },
      {
        id: "4-2",
        name: "Огненные пещеры",
        type: "lavaCave",
        length: 300,
        difficulty: 5
      },
      {
        id: "4-3",
        name: "Мосты над лавой",
        type: "lavaBridge",
        length: 330,
        difficulty: 6
      },
      {
        id: "4-4",
        name: "Крепость дракона",
        type: "dragonCastle",
        length: 380,
        difficulty: 7,
        boss: true
      }
    ]
  }
];

// ==========================================
// ПОЛУЧЕНИЕ МИРА
// ==========================================

export function getWorld(worldId) {
  return WORLDS.find(world => world.id === worldId);
}

// ==========================================
// ПОЛУЧЕНИЕ УРОВНЯ
// ==========================================

export function getLevel(worldId, levelId) {
  const world = getWorld(worldId);

  if (!world) return null;

  return world.levels.find(level => level.id === levelId);
}

// ==========================================
// ПЕРВЫЙ УРОВЕНЬ
// ==========================================

export const FIRST_LEVEL = {
  worldId: 1,
  levelId: "1-1"
};
