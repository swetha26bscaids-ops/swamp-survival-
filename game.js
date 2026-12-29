(() => {
  "use strict";

  const canvas = document.querySelector("#game-canvas");
  const context = canvas.getContext("2d");
  const gameShell = document.querySelector(".game-shell");
  const mainMenu = document.querySelector("#main-menu");
  const menuStartButton = document.querySelector("#menu-start");
  const instructionsButton = document.querySelector("#menu-instructions");
  const soundButton = document.querySelector("#sound-toggle");
  const soundLabel = document.querySelector("#sound-label");
  const exitButton = document.querySelector("#menu-exit");
  const instructionsDialog = document.querySelector("#instructions-dialog");
  const exitDialog = document.querySelector("#exit-dialog");
  const message = document.querySelector("#game-message");
  const messageTitle = document.querySelector("#message-title");
  const messageCopy = document.querySelector("#message-copy");
  const startButton = document.querySelector("#start-button");
  const restartButton = document.querySelector("#restart-button");
  const healthValue = document.querySelector("#health-value");
  const healthMeter = document.querySelector("#health-meter");
  const supplyCount = document.querySelector("#supply-count");
  const elapsedTime = document.querySelector("#elapsed-time");
  const coordinates = document.querySelector("#coordinates");
  const staminaValue = document.querySelector("#stamina-value");
  const staminaMeter = document.querySelector("#stamina-meter");
  const staminaStatus = document.querySelector("#stamina-status");
  const sprintButton = document.querySelector("#sprint-toggle");
  const scoreValue = document.querySelector("#score-value");
  const pickupCount = document.querySelector("#pickup-count");
  const levelLabel = document.querySelector("#level-label");
  const locationLabel = document.querySelector("#location-label");
  const objectiveCopy = document.querySelector("#objective-copy");
  const missionObjectives = document.querySelector("#mission-objectives");
  const objectiveRows = {
    cells: document.querySelector("#objective-cells"),
    switches: document.querySelector("#objective-switches"),
    hazards: document.querySelector("#objective-hazards"),
    exit: document.querySelector("#objective-exit"),
  };
  const objectiveProgress = {
    cells: document.querySelector("#objective-cells-progress"),
    switches: document.querySelector("#objective-switches-progress"),
    hazards: document.querySelector("#objective-hazards-progress"),
    exit: document.querySelector("#objective-exit-progress"),
  };
  const supplyLabel = document.querySelector("#supply-label");
  const supplyTotal = document.querySelector("#supply-total");
  const supplyLegendLabel = document.querySelector("#supply-legend-label");
  const interactionHint = document.querySelector("#interaction-hint");
  const interactButton = document.querySelector("#interact-button");
  const victoryScreen = document.querySelector("#victory-screen");
  const victoryKicker = document.querySelector("#victory-kicker");
  const victoryTitle = document.querySelector("#victory-title");
  const victoryCopy = document.querySelector("#victory-copy");
  const victoryLevelScore = document.querySelector("#victory-level-score");
  const victoryCampaignScore = document.querySelector("#victory-campaign-score");
  const victoryTime = document.querySelector("#victory-time");
  const victorySupplies = document.querySelector("#victory-supplies");
  const victorySupplyTitle = document.querySelector("#victory-supply-title");
  const victoryPickups = document.querySelector("#victory-pickups");
  const victoryCountdown = document.querySelector("#victory-countdown");
  const victoryContinueButton = document.querySelector("#victory-continue");

  const FIELD_ITEM_REWARDS = {
    berry: { stamina: 22, health: 0, points: 100, color: "#ef8b79", title: "BERRIES +100" },
    medkit: { stamina: 0, health: 22, points: 150, color: "#e8ead7", title: "FIRST AID +150" },
    ration: { stamina: 14, health: 8, points: 125, color: "#e9c878", title: "RATIONS +125" },
    fieldkit: { stamina: 25, health: 15, points: 400, color: "#a9e3be", title: "FIELD KIT +400" },
  };
  const LEVELS = [
    {
      number: 1,
      name: "The Forgotten Swamp",
      location: "BLACKWATER MARSH",
      night: false,
      objective: "Find five supply caches to unlock extraction. Take the safe trail, risk the Gator Cut for its field kit, and plan your rests.",
      briefing: "Find all five caches to unlock extraction. Follow the safe trail, risk the Gator Cut for its field kit, and pause at rest markers to recover.",
      supplyLabel: "SUPPLY CACHES",
      supplyShortLabel: "CACHES",
      supplyLegend: "SUPPLY CACHE",
      supplyRewardTitle: "CACHE +250",
      startLabel: "START",
      exitLabel: "EXTRACT",
      dangerLabel: "GATOR CUT",
      world: { width: 1800, height: 1200 },
      start: { x: 145, y: 150 },
      goal: { x: 1630, y: 1015 },
      supplyPoints: [
        { x: 420, y: 230 }, { x: 700, y: 355 }, { x: 965, y: 470 },
        { x: 1220, y: 620 }, { x: 1450, y: 805 },
      ],
      fieldPickups: [
        { x: 285, y: 186, type: "berry" }, { x: 365, y: 211, type: "ration" },
        { x: 500, y: 270, type: "medkit" }, { x: 580, y: 312, type: "berry" },
        { x: 660, y: 338, type: "ration" }, { x: 775, y: 397, type: "berry" },
        { x: 875, y: 447, type: "medkit" }, { x: 1035, y: 507, type: "ration" },
        { x: 1140, y: 575, type: "berry" }, { x: 1285, y: 671, type: "medkit" },
        { x: 1360, y: 728, type: "berry" }, { x: 1410, y: 773, type: "ration" },
        { x: 1500, y: 866, type: "berry" }, { x: 1560, y: 928, type: "medkit" },
        { x: 1600, y: 980, type: "ration" }, { x: 830, y: 300, type: "fieldkit" },
      ],
      dangerRouteNodes: [{ x: 700, y: 355 }, { x: 830, y: 300 }, { x: 965, y: 470 }],
      recoveryPoints: [{ x: 545, y: 278 }, { x: 1080, y: 535 }, { x: 1480, y: 900 }],
      enemyCount: 8,
      ambientParticleCount: 72,
      mushroomCount: 0,
      seed: 907,
      palette: {
        ground: "#6d8b50",
        earth: ["#65864b", "#6e8f50", "#779653", "#608047", "#7d9955", "#708d4e"],
        trailEdge: "#526c40",
        trailBorder: "#91a957",
        trailCenter: "#83a454",
        flecks: ["#9ab362", "#76984f", "#a9b969", "#6f914d"],
        grass: ["#6e9051", "#8a9b5b", "#52794a", "#a0a765"],
        particles: ["#d9e89a", "#c5e8a9", "#f0d98a"],
        deepWater: "#214b55",
        shallowWater: "#3d7970",
      },
    },
    {
      number: 2,
      name: "The Midnight Marsh",
      location: "MIDNIGHT MARSH",
      objective: "Recover all five signal cells, activate all three relays, stay below three hazard strikes, and reach the tower before stamina runs out.",
      briefing: "Level 2 — The Midnight Marsh. Recover five signal cells, activate all three relays, and reach the tower with stamina left. A third hazard strike or an empty stamina bar ends the run; your reserve is capped at 80, rest markers are scarce, and every relay costs 18 stamina.",
      supplyLabel: "SIGNAL CELLS",
      supplyShortLabel: "CELLS",
      supplyLegend: "SIGNAL CELL",
      supplyRewardTitle: "CELL +250",
      startLabel: "CAMP",
      exitLabel: "TOWER",
      dangerLabel: "GATOR CUT",
      night: true,
      staminaCapacity: 80,
      switchActivationCost: 18,
      moonlight: {
        shade: "rgba(3, 8, 27, .56)",
        moonX: 0.76,
        moonY: 0.16,
        disk: "#cbdcf5",
        glow: ["rgba(132, 177, 235, .27)", "rgba(92, 139, 202, .13)", "rgba(60, 103, 167, 0)"],
      },
      ambience: { frequency: 148, echoFrequency: 332, volume: 0.026, duration: 0.72, minInterval: 5.5, maxInterval: 9.5 },
      world: { width: 1800, height: 1200 },
      start: { x: 145, y: 1050 },
      goal: { x: 1630, y: 130 },
      supplyPoints: [
        { x: 390, y: 920 }, { x: 650, y: 780 }, { x: 930, y: 630 },
        { x: 1210, y: 470 }, { x: 1470, y: 285 },
      ],
      fieldPickups: [
        { x: 260, y: 990, type: "berry" }, { x: 330, y: 945, type: "ration" },
        { x: 480, y: 870, type: "medkit" }, { x: 570, y: 830, type: "berry" },
        { x: 850, y: 680, type: "berry" }, { x: 875, y: 590, type: "medkit" },
        { x: 1030, y: 570, type: "ration" }, { x: 1285, y: 430, type: "medkit" },
        { x: 1420, y: 325, type: "ration" }, { x: 1500, y: 240, type: "berry" },
        { x: 1560, y: 180, type: "medkit" }, { x: 800, y: 850, type: "fieldkit" },
      ],
      dangerRouteNodes: [{ x: 650, y: 780 }, { x: 800, y: 850 }, { x: 930, y: 630 }],
      recoveryPoints: [{ x: 520, y: 845 }, { x: 1540, y: 210 }],
      switches: [
        {
          id: "moon-bridge",
          type: "bridge",
          x: 520,
          y: 850,
          label: "MOON BRIDGE",
          action: "RAISE BRIDGE",
          activeLabel: "BRIDGE ACTIVE",
          barrier: { x: 790, y: 705, angle: -0.49, length: 148, width: 76, waterRx: 55, waterRy: 24 },
        },
        {
          id: "reed-gate",
          type: "gate",
          x: 1028,
          y: 574,
          label: "REED GATE",
          action: "OPEN GATE",
          activeLabel: "GATE OPEN",
          barrier: { x: 1115, y: 522, angle: 1.05, length: 122, width: 15 },
        },
        {
          id: "bramble-path",
          type: "path",
          x: 1342,
          y: 376,
          label: "BRAMBLE PATH",
          action: "CLEAR PATH",
          activeLabel: "PATH OPEN",
          barrier: { x: 1430, y: 314, angle: 0.96, length: 112, width: 22 },
        },
      ],
      waterCurrents: [
        { id: "gator-run", label: "GATOR RUN", x: 800, y: 840, rx: 74, ry: 34, angle: 0.44, flowX: 0.91, flowY: 0.42, strength: 48, staminaDrain: 8 },
        { id: "reed-channel", label: "REED CHANNEL", x: 1070, y: 460, rx: 64, ry: 27, angle: -0.52, flowX: 0.82, flowY: -0.57, strength: 42, staminaDrain: 7 },
        { id: "tower-undertow", label: "TOWER UNDERTOW", x: 1390, y: 340, rx: 68, ry: 29, angle: -0.62, flowX: -0.83, flowY: 0.56, strength: 50, staminaDrain: 9 },
      ],
      floatingObstacleCount: 8,
      waterCreatureCount: 6,
      enemyCount: 10,
      ambientParticleCount: 48,
      mushroomCount: 48,
      seed: 2701,
      palette: {
        ground: "#0b1426",
        earth: ["#101c32", "#14233d", "#182943", "#0d1a31", "#1b2c47", "#13213a"],
        terrainFlecks: ["rgba(134, 171, 219, .12)", "rgba(1, 7, 23, .3)"],
        trailEdge: "#101a2d",
        trailBorder: "#334765",
        trailCenter: "#273b5b",
        trailFleck: "rgba(170, 205, 235, .48)",
        flecks: ["#7891b3", "#5f7c9f", "#9aa9be", "#526d8a"],
        grass: ["#304850", "#46605c", "#253d49", "#596a68"],
        particles: ["#a6d9ff", "#9af0dc", "#c6b5ff"],
        deepWater: "#061327",
        shallowWater: "#103554",
        mudColors: ["#10192a", "#292b3b", "#3b3d51"],
        water: {
          deepBank: "#102139",
          shallowBank: "#1d3140",
          deepHighlight: "#102949",
          shallowHighlight: "#1b4c69",
          deepRipples: ["rgba(163, 205, 244, .72)", "rgba(81, 143, 196, .56)"],
          shallowRipples: ["rgba(169, 225, 238, .72)", "rgba(87, 169, 197, .58)"],
          reflection: "rgba(173, 220, 250, .68)",
          bubble: "rgba(190, 228, 255, .76)",
        },
        canopyShades: [
          ["#101b31", "#1c2c48", "#29405e", "#58728e"],
          ["#121e34", "#20334e", "#314963", "#68809a"],
          ["#111a30", "#1c3049", "#2b4662", "#71869b"],
          ["#0f1b30", "#1a2a46", "#29415e", "#536f8c"],
        ],
        reedShades: ["#28464e", "#38565d", "#506a69"],
        reedBase: "#111e31",
        reedFlower: "#a998e1",
        reedTip: "#79c8c0",
        stoneShades: [
          ["#222d43", "#35445d", "#596a82"],
          ["#27334a", "#3d4c65", "#68788d"],
          ["#202e43", "#354a5b", "#607789"],
        ],
        logShades: [
          ["#202438", "#34374e", "#51536a", "#58706e"],
          ["#1c2638", "#303a4d", "#4a576b", "#5d776e"],
          ["#25273a", "#3d3a50", "#5a5269", "#64756c"],
        ],
        enemyShades: ["#414267", "#292d4b", "#b9edff"],
        beaconColors: ["#a6e9ff", "#72b7e7", "#d9f6ff"],
        fogStops: ["rgba(147, 177, 219, .15)", "rgba(94, 132, 186, .085)"],
        mushroomCaps: ["#63e2d1", "#b39cff", "#d2e985"],
      },
    },
    {
      number: 3,
      name: "The Toxic Sanctuary",
      location: "TOXIC SANCTUARY",
      objective: "Recover all five antidote vials and escape the poisoned sanctuary through the ancient ruins.",
      briefing: "Level 3 — The Toxic Sanctuary. Poisonous water, dead trees, and toxic fog surround the ancient ruins. Recover five antidote vials, watch for mystical lightning, and reach the sanctuary exit.",
      supplyLabel: "ANTIDOTE VIALS",
      supplyShortLabel: "VIALS",
      supplyLegend: "ANTIDOTE VIAL",
      supplyRewardTitle: "VIAL +250",
      startLabel: "ENTRY",
      exitLabel: "SANCTUARY",
      dangerLabel: "TOXIC CUT",
      night: true,
      moonlight: {
        shade: "rgba(5, 14, 12, .43)",
        moonX: 0.72,
        moonY: 0.13,
        disk: "#c5e99a",
        glow: ["rgba(191, 255, 128, .31)", "rgba(103, 202, 97, .17)", "rgba(46, 122, 64, 0)"],
      },
      ambience: { frequency: 94, echoFrequency: 277, volume: 0.034, duration: 1.05, minInterval: 4.8, maxInterval: 8.2 },
      lightning: { interval: 9.2, boltColor: "#dcff8a", flashColor: "rgba(163, 255, 104, .16)" },
      world: { width: 1800, height: 1200 },
      treeCount: 0,
      deadTreeCount: 56,
      ruins: [
        { x: 430, y: 520, scale: 0.92, rotation: -0.12, radius: 34 },
        { x: 900, y: 355, scale: 1.18, rotation: 0.16, radius: 42 },
        { x: 1260, y: 675, scale: 1.08, rotation: -0.24, radius: 39 },
        { x: 1540, y: 650, scale: 0.88, rotation: 0.3, radius: 32 },
      ],
      start: { x: 145, y: 1050 },
      goal: { x: 1630, y: 130 },
      supplyPoints: [
        { x: 390, y: 920 }, { x: 650, y: 780 }, { x: 930, y: 630 },
        { x: 1210, y: 470 }, { x: 1470, y: 285 },
      ],
      fieldPickups: [
        { x: 260, y: 990, type: "berry" }, { x: 330, y: 945, type: "ration" },
        { x: 480, y: 870, type: "medkit" }, { x: 570, y: 830, type: "berry" },
        { x: 850, y: 680, type: "berry" }, { x: 875, y: 590, type: "medkit" },
        { x: 1030, y: 570, type: "ration" }, { x: 1285, y: 430, type: "medkit" },
        { x: 1420, y: 325, type: "ration" }, { x: 1500, y: 240, type: "berry" },
        { x: 1560, y: 180, type: "medkit" }, { x: 1600, y: 155, type: "ration" },
      ],
      dangerRouteNodes: [{ x: 650, y: 780 }, { x: 810, y: 850 }, { x: 930, y: 630 }],
      recoveryPoints: [{ x: 520, y: 845 }, { x: 1540, y: 210 }],
      enemyCount: 13,
      ambientParticleCount: 96,
      mushroomCount: 72,
      seed: 3811,
      palette: {
        ground: "#111b12",
        earth: ["#142015", "#1a2918", "#202e1a", "#101b13", "#29331a", "#182519"],
        terrainFlecks: ["rgba(177, 229, 91, .12)", "rgba(8, 18, 12, .34)"],
        trailEdge: "#202619",
        trailBorder: "#52613a",
        trailCenter: "#3d5030",
        trailFleck: "rgba(205, 230, 129, .52)",
        flecks: ["#9bad4f", "#738b40", "#c3c66b", "#617842"],
        grass: ["#415334", "#657143", "#34472d", "#7d8450"],
        particles: ["#d0ff64", "#a9f57b", "#dbf6a1", "#c5d989"],
        deepWater: "#143d19",
        shallowWater: "#286326",
        mudColors: ["#1a2515", "#333c1b", "#4b5220"],
        water: {
          deepBank: "#20351b",
          shallowBank: "#3c5021",
          deepHighlight: "#28651f",
          shallowHighlight: "#4b8c2c",
          deepRipples: ["rgba(206, 255, 95, .82)", "rgba(127, 207, 55, .7)"],
          shallowRipples: ["rgba(221, 255, 112, .86)", "rgba(145, 226, 65, .72)"],
          reflection: "rgba(222, 255, 132, .82)",
          bubble: "rgba(225, 255, 118, .88)",
        },
        reedShades: ["#52623a", "#6f7e42", "#91924a"],
        reedBase: "#232b18",
        reedFlower: "#bdca63",
        reedTip: "#b4d65d",
        deadTreeShades: ["#24271b", "#3a3b25", "#66583a", "#98a14a"],
        ruinShades: ["#343b2b", "#5c6040", "#9baa5b"],
        beaconColors: ["#d0ff64", "#8fb94f", "#f0ffd0"],
        fogStops: ["rgba(170, 255, 75, .24)", "rgba(120, 194, 50, .14)"],
        mushroomCaps: ["#b2f34b", "#d0ff72", "#8ddc43", "#d3d86a"],
      },
    },
  ];
  let activeLevelIndex = 0;
  let activeLevel = LEVELS[activeLevelIndex];
  let WORLD = activeLevel.world;
  let START = activeLevel.start;
  let GOAL = activeLevel.goal;
  let SUPPLY_POINTS = activeLevel.supplyPoints;
  let FIELD_PICKUPS = activeLevel.fieldPickups;
  let ROUTE_NODES = [START, ...SUPPLY_POINTS, GOAL];
  let DANGER_ROUTE_NODES = activeLevel.dangerRouteNodes;
  let RECOVERY_POINT_SPAWNS = activeLevel.recoveryPoints;
  let TOTAL_SUPPLIES = SUPPLY_POINTS.length;
  let TOTAL_FIELD_PICKUPS = FIELD_PICKUPS.length;
  const DANGER_ROUTE_STAMINA_FACTOR = 1.75;
  const DANGER_ROUTE_SPEED_FACTOR = 0.9;
  const CURRENT_SPEED_FACTOR = 0.78;
  const FLOATING_OBSTACLE_STAMINA_PENALTY = 8;
  const WATER_CREATURE_STAMINA_PENALTY = 16;
  const WATER_CREATURE_HEALTH_PENALTY = 6;
  const MAX_HAZARD_STRIKES = 3;
  const RECOVERY_HOLD_TIME = 1.5;
  const AUTO_ADVANCE_SECONDS = 7;
  const COLLISION_CELL_SIZE = 64;
  const SPRINT_SPEED = 238;
  const EXHAUSTED_SPEED = 78;
  const WALK_STAMINA_DRAIN = 2.4;
  const SPRINT_STAMINA_DRAIN = 18;
  const STAMINA_RECOVERY_RATE = 22;
  const STAMINA_REST_DELAY = 0.85;
  const EXHAUSTION_RECOVERY_THRESHOLD = 20;
  const MUD_SPEED_FACTOR = 0.62;
  const MUD_STAMINA_FACTOR = 1.5;
  const keys = new Set();
  const heldDirections = new Set();
  const player = {
    x: START.x, y: START.y, vx: 0, vy: 0, radius: 13, speed: 148, health: 100, stamina: 100,
    facing: "down", walkPhase: 0, walking: false, sprinting: false, exhausted: false,
    inputActive: false, recoveryDelay: 0, inMud: false, onDangerRoute: false, atRecoveryPoint: false,
    currentZone: null,
  };
  const camera = { x: 0, y: 0 };
  const supplies = [];
  const collectibles = [];
  const recoveryPoints = [];
  const pickupEffects = [];
  const ambientParticles = [];
  const burstParticles = [];
  const mushroomClusters = [];
  const worldSwitches = [];
  const waterCurrents = [];
  const floatingObstacles = [];
  const waterCreatures = [];
  const enemies = [];
  const pools = [];
  const trees = [];
  const deadTrees = [];
  const ruins = [];
  const mudPatches = [];
  const stones = [];
  const logs = [];
  const grass = [];
  const reeds = [];
  const collisionGrid = new Map();
  let terrainLayer = null;
  let running = false;
  let finished = false;
  let collected = 0;
  let collectedPickups = 0;
  let score = 0;
  let campaignScore = 0;
  let elapsed = 0;
  let lastFrame = 0;
  let damageCooldown = 0;
  let hazardHits = 0;
  let hazardHitCooldown = 0;
  let frameWidth = 0;
  let frameHeight = 0;
  let soundEnabled = true;
  let audioContext = null;
  let audioMaster = null;
  let atmosphereSoundTimer = 0;
  let touchSprinting = false;
  let interactionPressed = false;
  let levelTransitionTimeout = null;
  let levelCountdownInterval = null;
  let levelBriefingTimeout = null;

  function getStaminaCapacity() {
    return activeLevel.staminaCapacity || 100;
  }

  let seed = 907;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  function distanceToPath(x, y, nodes) {
    let nearestDistance = Infinity;
    for (let index = 0; index < nodes.length - 1; index++) {
      const start = nodes[index];
      const end = nodes[index + 1];
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const lengthSquared = dx * dx + dy * dy;
      const projection = Math.max(0, Math.min(1, ((x - start.x) * dx + (y - start.y) * dy) / lengthSquared));
      const nearestX = start.x + projection * dx;
      const nearestY = start.y + projection * dy;
      nearestDistance = Math.min(nearestDistance, Math.hypot(x - nearestX, y - nearestY));
    }
    return nearestDistance;
  }

  function isNearRoute(x, y, clearance) {
    return distanceToPath(x, y, ROUTE_NODES) < clearance
      || distanceToPath(x, y, DANGER_ROUTE_NODES) < clearance;
  }

  function isOnDangerRoute(x, y) {
    return distanceToPath(x, y, DANGER_ROUTE_NODES) < 34
      && distanceToPath(x, y, ROUTE_NODES) > 48;
  }

  function randomCurrentPosition(current, span) {
    const angle = random() * Math.PI * 2;
    const radius = Math.sqrt(random()) * span;
    const localX = Math.cos(angle) * current.rx * radius;
    const localY = Math.sin(angle) * current.ry * radius;
    const cosine = Math.cos(current.angle);
    const sine = Math.sin(current.angle);
    return {
      x: current.x + localX * cosine - localY * sine,
      y: current.y + localX * sine + localY * cosine,
    };
  }

  function isNearRewardOrSwitch(x, y, clearance) {
    return supplies.some((supply) => Math.hypot(x - supply.x, y - supply.y) < clearance)
      || collectibles.some((pickup) => Math.hypot(x - pickup.x, y - pickup.y) < clearance)
      || worldSwitches.some((worldSwitch) => Math.hypot(x - worldSwitch.x, y - worldSwitch.y) < clearance);
  }

  function createWorld() {
    for (const definition of activeLevel.switches || []) {
      worldSwitches.push({ ...definition, activated: false });
    }
    for (const definition of activeLevel.ruins || []) {
      ruins.push({ ...definition, phase: random() * Math.PI * 2 });
    }

    for (const point of SUPPLY_POINTS) {
      supplies.push({ x: point.x, y: point.y, found: false, phase: random() * Math.PI * 2 });
    }
    for (const pickup of FIELD_PICKUPS) {
      collectibles.push({ ...pickup, found: false, phase: random() * Math.PI * 2 });
    }
    for (const point of RECOVERY_POINT_SPAWNS) {
      recoveryPoints.push({ ...point, phase: random() * Math.PI * 2, progress: 0, used: false });
    }

    for (let index = 0; index < activeLevel.enemyCount; index++) {
      enemies.push({
        x: 100 + random() * (WORLD.width - 200),
        y: 100 + random() * (WORLD.height - 200),
        angle: random() * Math.PI * 2,
        speed: 39 + random() * 17,
        radius: 14,
        phase: random() * 5,
      });
    }

    for (let index = 0; index < 28; index++) {
      let x = 100 + random() * 1600;
      let y = 80 + random() * 1040;
      let rx = 30 + random() * 96;
      let ry = 16 + random() * 40;
      let depth = random() > 0.62;
      let attempts = 0;
      while (isNearRoute(x, y, rx + 56) && attempts < 28) {
        x = 100 + random() * 1600;
        y = 80 + random() * 1040;
        rx = 30 + random() * 96;
        ry = 16 + random() * 40;
        depth = random() > 0.62;
        attempts++;
      }
      pools.push({
        x, y, rx, ry, depth,
        rotation: random() * Math.PI,
        phase: random() * Math.PI * 2,
      });
    }

    for (const definition of activeLevel.waterCurrents || []) {
      const current = { ...definition, phase: random() * Math.PI * 2 };
      waterCurrents.push(current);
      pools.push({
        x: current.x,
        y: current.y,
        rx: current.rx,
        ry: current.ry,
        depth: false,
        rotation: current.angle,
        phase: current.phase,
        currentId: current.id,
      });
    }

    for (const worldSwitch of worldSwitches) {
      if (worldSwitch.type !== "bridge") continue;
      pools.push({
        x: worldSwitch.barrier.x,
        y: worldSwitch.barrier.y,
        rx: worldSwitch.barrier.waterRx,
        ry: worldSwitch.barrier.waterRy,
        depth: true,
        rotation: worldSwitch.barrier.angle,
        phase: random() * Math.PI * 2,
        bridgeId: worldSwitch.id,
      });
    }

    for (let index = 0; index < activeLevel.floatingObstacleCount; index++) {
      const current = waterCurrents[index % waterCurrents.length];
      let position = randomCurrentPosition(current, 0.58);
      for (let attempt = 0; attempt < 16 && isNearRewardOrSwitch(position.x, position.y, 36); attempt++) {
        position = randomCurrentPosition(current, 0.58);
      }
      const speed = 9 + random() * 9;
      const vx = current.flowX * speed;
      const vy = current.flowY * speed;
      floatingObstacles.push({
        ...position,
        vx,
        vy,
        angle: Math.atan2(vy, vx),
        length: 28 + random() * 18,
        width: 9 + random() * 4,
        phase: random() * Math.PI * 2,
        currentId: current.id,
        contactCooldown: 0,
      });
    }

    for (let index = 0; index < activeLevel.waterCreatureCount; index++) {
      const current = waterCurrents[index % waterCurrents.length];
      let position = randomCurrentPosition(current, 0.56);
      for (let attempt = 0; attempt < 16 && isNearRewardOrSwitch(position.x, position.y, 30); attempt++) {
        position = randomCurrentPosition(current, 0.56);
      }
      const speed = 13 + random() * 10;
      const vx = current.flowX * speed;
      const vy = current.flowY * speed;
      waterCreatures.push({
        ...position,
        vx,
        vy,
        angle: Math.atan2(vy, vx),
        speed,
        radius: 11 + random() * 4,
        phase: random() * Math.PI * 2,
        currentId: current.id,
        contactCooldown: 0,
      });
    }

    const treeCount = activeLevel.treeCount === undefined ? 155 : activeLevel.treeCount;
    for (let index = 0; index < treeCount; index++) {
      let x = 25 + random() * 1750;
      let y = 20 + random() * 1160;
      let attempts = 0;
      while (isNearRoute(x, y, 52) && attempts < 24) {
        x = 25 + random() * 1750;
        y = 20 + random() * 1160;
        attempts++;
      }
      trees.push({
        x,
        y,
        size: 10 + random() * 12,
        tint: Math.floor(random() * 4),
        phase: random() * Math.PI * 2,
      });
    }

    for (let index = 0; index < (activeLevel.deadTreeCount || 0); index++) {
      let x = 25 + random() * 1750;
      let y = 30 + random() * 1140;
      const size = 22 + random() * 20;
      let attempts = 0;
      while (
        (isNearRoute(x, y, 65)
          || isNearRewardOrSwitch(x, y, 54)
          || ruins.some((ruin) => Math.hypot(x - ruin.x, y - ruin.y) < ruin.radius + 18))
        && attempts < 28
      ) {
        x = 25 + random() * 1750;
        y = 30 + random() * 1140;
        attempts++;
      }
      deadTrees.push({
        x,
        y,
        size,
        angle: (random() - 0.5) * 0.24,
        phase: random() * Math.PI * 2,
      });
    }

    for (let index = 0; index < 34; index++) {
      let x = 35 + random() * 1730;
      let y = 30 + random() * 1140;
      let rx = 18 + random() * 55;
      let ry = 10 + random() * 25;
      let attempts = 0;
      while (isNearRoute(x, y, rx + 20) && attempts < 20) {
        x = 35 + random() * 1730;
        y = 30 + random() * 1140;
        rx = 18 + random() * 55;
        ry = 10 + random() * 25;
        attempts++;
      }
      mudPatches.push({
        x, y, rx, ry,
        phase: random() * Math.PI * 2,
      });
    }

    for (let index = 0; index < 210; index++) {
      stones.push({
        x: 20 + random() * 1760,
        y: 20 + random() * 1160,
        size: 6 + random() * 12,
        tint: Math.floor(random() * 3),
      });
    }

    for (let index = 0; index < 34; index++) {
      let x = 45 + random() * 1710;
      let y = 35 + random() * 1130;
      const length = 28 + random() * 44;
      let attempts = 0;
      while (isNearRoute(x, y, length * 0.5 + 52) && attempts < 28) {
        x = 45 + random() * 1710;
        y = 35 + random() * 1130;
        attempts++;
      }
      logs.push({
        x,
        y,
        length,
        width: 8 + random() * 7,
        angle: Math.floor(random() * 4) * Math.PI / 4,
        tint: Math.floor(random() * 3),
      });
    }

    for (let index = 0; index < 560; index++) {
      grass.push({
        x: 12 + random() * 1775,
        y: 12 + random() * 1175,
        height: 5 + random() * 10,
        tint: Math.floor(random() * 4),
        phase: random() * Math.PI * 2,
      });
    }

    for (let index = 0; index < 125; index++) {
      const pool = pools[index % pools.length];
      const angle = random() * Math.PI * 2;
      const distance = 12 + random() * 30;
      reeds.push({
        x: pool.x + Math.cos(angle) * (pool.rx + distance),
        y: pool.y + Math.sin(angle) * (pool.ry + distance * 0.55),
        height: 10 + random() * 12,
        phase: random() * Math.PI * 2,
        tint: Math.floor(random() * 3),
      });
    }

    terrainLayer = createTerrainLayer();
    buildCollisionGrid();
    for (let index = 0; index < activeLevel.ambientParticleCount; index++) {
      ambientParticles.push({
        x: random() * WORLD.width,
        y: random() * WORLD.height,
        phase: random() * Math.PI * 2,
        speed: 0.45 + random() * 0.8,
        drift: 5 + random() * 13,
        size: random() > 0.82 ? 3 : 2,
        color: activeLevel.palette.particles[Math.floor(random() * activeLevel.palette.particles.length)],
      });
    }
    for (let index = 0; index < activeLevel.mushroomCount; index++) {
      let x = 30 + random() * (WORLD.width - 60);
      let y = 30 + random() * (WORLD.height - 60);
      let attempts = 0;
      while (isNearRoute(x, y, 42) && attempts < 24) {
        x = 30 + random() * (WORLD.width - 60);
        y = 30 + random() * (WORLD.height - 60);
        attempts++;
      }
      mushroomClusters.push({
        x,
        y,
        scale: 0.75 + random() * 0.65,
        phase: random() * Math.PI * 2,
        tint: Math.floor(random() * activeLevel.palette.mushroomCaps.length),
      });
    }
  }

  function clearLevelWorld() {
    for (const entities of [supplies, collectibles, recoveryPoints, pickupEffects, ambientParticles, burstParticles, mushroomClusters, worldSwitches, waterCurrents, floatingObstacles, waterCreatures, enemies, pools, trees, deadTrees, ruins, mudPatches, stones, logs, grass, reeds]) {
      entities.length = 0;
    }
    collisionGrid.clear();
  }

  function updateLevelUi() {
    levelLabel.textContent = `LEVEL ${String(activeLevel.number).padStart(2, "0")}`;
    locationLabel.textContent = activeLevel.location;
    objectiveCopy.textContent = activeLevel.objective;
    supplyLabel.textContent = `${activeLevel.supplyLabel} RECOVERED`;
    supplyTotal.textContent = ` / ${TOTAL_SUPPLIES}`;
    supplyLegendLabel.textContent = activeLevel.supplyLegend;
    updateInteractionUi();
  }

  function updateInteractionUi() {
    const available = running && activeLevel.switches && activeLevel.switches.length > 0;
    interactionHint.hidden = !available;
    interactButton.hidden = !available;
    if (available) {
      const cost = activeLevel.switchActivationCost || 0;
      interactionHint.textContent = `• LEVEL 2 SWITCHES COST ${cost} STAMINA — PRESS E`;
      interactButton.textContent = `◉  USE SWITCH · ${cost} STAMINA`;
    }
  }

  function loadLevel(index, carryResources) {
    const carriedHealth = player.health;
    const carriedStamina = player.stamina;
    const carriedExhaustion = player.exhausted;
    clearLevelWorld();

    activeLevelIndex = index;
    activeLevel = LEVELS[activeLevelIndex];
    WORLD = activeLevel.world;
    START = activeLevel.start;
    GOAL = activeLevel.goal;
    SUPPLY_POINTS = activeLevel.supplyPoints;
    FIELD_PICKUPS = activeLevel.fieldPickups;
    ROUTE_NODES = [START, ...SUPPLY_POINTS, GOAL];
    DANGER_ROUTE_NODES = activeLevel.dangerRouteNodes;
    RECOVERY_POINT_SPAWNS = activeLevel.recoveryPoints;
    TOTAL_SUPPLIES = SUPPLY_POINTS.length;
    TOTAL_FIELD_PICKUPS = FIELD_PICKUPS.length;
    seed = activeLevel.seed;

    player.x = START.x;
    player.y = START.y;
    player.vx = 0;
    player.vy = 0;
    player.health = carryResources ? carriedHealth : 100;
    player.stamina = carryResources ? Math.min(carriedStamina, getStaminaCapacity()) : getStaminaCapacity();
    player.facing = "down";
    player.walkPhase = 0;
    player.walking = false;
    player.sprinting = false;
    player.exhausted = carryResources && carriedExhaustion;
    player.inputActive = false;
    player.recoveryDelay = 0;
    player.inMud = false;
    player.onDangerRoute = false;
    player.currentZone = null;
    player.atRecoveryPoint = false;
    interactionPressed = false;
    touchSprinting = false;
    sprintButton.setAttribute("aria-pressed", "false");
    keys.clear();
    heldDirections.clear();

    running = false;
    finished = false;
    collected = 0;
    collectedPickups = 0;
    score = 0;
    elapsed = 0;
    lastFrame = 0;
    damageCooldown = 0;
    hazardHits = 0;
    hazardHitCooldown = 0;
    atmosphereSoundTimer = 1.2;
    terrainLayer = null;
    victoryScreen.hidden = true;

    createWorld();
    updateLevelUi();
    updateHud();
    render();
  }

  function buildCollisionGrid() {
    collisionGrid.clear();
    const clearings = [
      { x: START.x, y: START.y, radius: 48 },
      { x: GOAL.x, y: GOAL.y, radius: 52 },
      ...supplies.map((supply) => ({ x: supply.x, y: supply.y, radius: 38 })),
      ...collectibles.map((pickup) => ({ x: pickup.x, y: pickup.y, radius: 32 })),
      ...recoveryPoints.map((point) => ({ x: point.x, y: point.y, radius: 34 })),
      ...worldSwitches.map((worldSwitch) => ({ x: worldSwitch.x, y: worldSwitch.y, radius: 38 })),
    ];

    function addObstacle(obstacle) {
      if (clearings.some((clearing) => Math.hypot(obstacle.x - clearing.x, obstacle.y - clearing.y) < clearing.radius + obstacle.radius)) return;
      const cellX = Math.floor(obstacle.x / COLLISION_CELL_SIZE);
      const cellY = Math.floor(obstacle.y / COLLISION_CELL_SIZE);
      const key = `${cellX},${cellY}`;
      const cell = collisionGrid.get(key) || [];
      cell.push(obstacle);
      collisionGrid.set(key, cell);
    }

    for (const tree of trees) {
      if (!isNearRoute(tree.x, tree.y + 5, 48)) {
        addObstacle({ x: tree.x, y: tree.y + 5, radius: Math.max(9, tree.size * 0.68) });
      }
    }
    for (const deadTree of deadTrees) {
      addObstacle({ x: deadTree.x, y: deadTree.y, radius: Math.max(8, deadTree.size * 0.22) });
    }
    for (const ruin of ruins) {
      addObstacle({ x: ruin.x, y: ruin.y, radius: ruin.radius || 30 });
    }
    for (const stone of stones) {
      if (!isNearRoute(stone.x, stone.y, 36)) {
        addObstacle({ x: stone.x, y: stone.y, radius: Math.max(7, stone.size * 0.58) });
      }
    }
    for (const log of logs) {
      if (isNearRoute(log.x, log.y, log.length * 0.5 + 44)) continue;
      const halfLength = log.length * 0.5;
      const dx = Math.cos(log.angle) * halfLength;
      const dy = Math.sin(log.angle) * halfLength;
      addObstacle({
        x: log.x,
        y: log.y,
        x1: log.x - dx,
        y1: log.y - dy,
        x2: log.x + dx,
        y2: log.y + dy,
        radius: log.width * 0.5 + 2,
      });
    }
  }

  function drawPixelEllipse(target, centerX, centerY, radiusX, radiusY, color, pixelSize) {
    target.fillStyle = color;
    const startX = Math.floor((centerX - radiusX) / pixelSize) * pixelSize;
    const endX = centerX + radiusX;
    const startY = Math.floor((centerY - radiusY) / pixelSize) * pixelSize;
    const endY = centerY + radiusY;

    for (let y = startY; y <= endY; y += pixelSize) {
      for (let x = startX; x <= endX; x += pixelSize) {
        const dx = (x + pixelSize / 2 - centerX) / radiusX;
        const dy = (y + pixelSize / 2 - centerY) / radiusY;
        const edge = (((x / pixelSize) * 7 + (y / pixelSize) * 11) % 5 - 2) * 0.035;
        if (dx * dx + dy * dy < 1 + edge) target.fillRect(x, y, pixelSize, pixelSize);
      }
    }
  }

  function drawGrassyTrail(target) {
    const palette = activeLevel.palette;

    function traceTrail() {
      target.beginPath();
      target.moveTo(ROUTE_NODES[0].x, ROUTE_NODES[0].y);
      for (let index = 0; index < ROUTE_NODES.length - 1; index++) {
        const start = ROUTE_NODES[index];
        const end = ROUTE_NODES[index + 1];
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const distance = Math.hypot(dx, dy);
        const bend = index % 2 === 0 ? 20 : -20;
        const controlX = (start.x + end.x) / 2 - (dy / distance) * bend;
        const controlY = (start.y + end.y) / 2 + (dx / distance) * bend;
        target.quadraticCurveTo(controlX, controlY, end.x, end.y);
      }
    }

    target.save();
    target.lineCap = "round";
    target.lineJoin = "round";
    traceTrail();
    target.strokeStyle = palette.trailEdge;
    target.lineWidth = 108;
    target.stroke();
    traceTrail();
    target.strokeStyle = palette.trailBorder;
    target.lineWidth = 88;
    target.stroke();
    traceTrail();
    target.strokeStyle = palette.trailCenter;
    target.lineWidth = 67;
    target.stroke();
    traceTrail();
    target.strokeStyle = palette.trailFleck || "rgba(187, 204, 119, .48)";
    target.lineWidth = 2;
    target.setLineDash([5, 15]);
    target.stroke();
    target.setLineDash([]);

    for (let segment = 0; segment < ROUTE_NODES.length - 1; segment++) {
      const start = ROUTE_NODES[segment];
      const end = ROUTE_NODES[segment + 1];
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const distance = Math.hypot(dx, dy);
      const bend = segment % 2 === 0 ? 20 : -20;
      const controlX = (start.x + end.x) / 2 - (dy / distance) * bend;
      const controlY = (start.y + end.y) / 2 + (dx / distance) * bend;
      const normalX = -dy / distance;
      const normalY = dx / distance;
      const samples = Math.ceil(distance / 25);

      for (let sample = 2; sample < samples; sample += 2) {
        const t = sample / samples;
        const inverse = 1 - t;
        const centerX = inverse * inverse * start.x + 2 * inverse * t * controlX + t * t * end.x;
        const centerY = inverse * inverse * start.y + 2 * inverse * t * controlY + t * t * end.y;
        for (let fleck = 0; fleck < 3; fleck++) {
          const offset = (random() - 0.5) * 55;
          const x = Math.round((centerX + normalX * offset) / 4) * 4;
          const y = Math.round((centerY + normalY * offset) / 4) * 4;
          target.fillStyle = palette.flecks[Math.floor(random() * palette.flecks.length)];
          target.globalAlpha = 0.35 + random() * 0.35;
          target.fillRect(x, y, random() > 0.7 ? 8 : 4, 4);
        }
      }
    }
    target.globalAlpha = 1;
    target.restore();
  }

  function createTerrainLayer() {
    const terrain = document.createElement("canvas");
    terrain.width = WORLD.width;
    terrain.height = WORLD.height;
    const ground = terrain.getContext("2d");
    ground.imageSmoothingEnabled = false;
    ground.fillStyle = activeLevel.palette.ground;
    ground.fillRect(0, 0, WORLD.width, WORLD.height);

    const earthTones = activeLevel.palette.earth;
    const terrainFlecks = activeLevel.palette.terrainFlecks
      || ["rgba(151, 164, 91, .16)", "rgba(12, 31, 24, .19)"];
    for (let y = 0; y < WORLD.height; y += 24) {
      for (let x = 0; x < WORLD.width; x += 24) {
        const tone = earthTones[Math.floor(random() * earthTones.length)];
        ground.fillStyle = tone;
        ground.globalAlpha = 0.25 + random() * 0.22;
        ground.fillRect(x, y, 24, 24);
        ground.globalAlpha = 1;

        for (let fleck = 0; fleck < 3; fleck++) {
          ground.fillStyle = terrainFlecks[random() > 0.52 ? 0 : 1];
          ground.fillRect(x + Math.floor(random() * 7) * 3, y + Math.floor(random() * 7) * 3, 3, 3);
        }
      }
    }

    const mudColors = activeLevel.palette.mudColors || ["#52663e", "#796640", "#8d7747"];
    for (const patch of mudPatches) {
      drawPixelEllipse(ground, patch.x, patch.y, patch.rx + 6, patch.ry + 4, mudColors[0], 5);
      drawPixelEllipse(ground, patch.x, patch.y, patch.rx, patch.ry, mudColors[1], 5);
      drawPixelEllipse(ground, patch.x - 3, patch.y - 2, patch.rx * 0.62, patch.ry * 0.53, mudColors[2], 5);
    }

    const waterColors = activeLevel.palette.water;
    for (const pool of pools) {
      ground.save();
      ground.translate(pool.x, pool.y);
      ground.rotate(pool.rotation);
      drawPixelEllipse(
        ground,
        0,
        0,
        pool.rx + 9,
        pool.ry + 7,
        waterColors ? (pool.depth ? waterColors.deepBank : waterColors.shallowBank) : (pool.depth ? "#516d4c" : "#667f4c"),
        6,
      );
      drawPixelEllipse(ground, 0, 0, pool.rx, pool.ry, pool.depth ? activeLevel.palette.deepWater : activeLevel.palette.shallowWater, 6);
      drawPixelEllipse(
        ground,
        -3,
        -2,
        pool.rx * 0.72,
        pool.ry * 0.67,
        waterColors ? (pool.depth ? waterColors.deepHighlight : waterColors.shallowHighlight) : (pool.depth ? "#2a5b63" : "#4a8d7b"),
        6,
      );
      drawPixelEllipse(
        ground,
        -pool.rx * 0.22,
        -pool.ry * 0.28,
        pool.rx * 0.26,
        3,
        waterColors ? (pool.depth ? "rgba(173, 220, 250, .34)" : "rgba(190, 228, 255, .42)") : (pool.depth ? "rgba(177, 209, 195, .34)" : "rgba(197, 221, 151, .42)"),
        3,
      );
      ground.restore();
    }

    drawGrassyTrail(ground);
    return terrain;
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    frameWidth = bounds.width;
    frameHeight = bounds.height;
    canvas.width = Math.round(frameWidth * pixelRatio);
    canvas.height = Math.round(frameHeight * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    render();
  }

  function showMessage(title, copy, buttonLabel, showButton) {
    victoryScreen.hidden = true;
    updateInteractionUi();
    message.classList.remove("level-transition");
    messageTitle.textContent = title;
    messageCopy.textContent = copy;
    startButton.innerHTML = `${buttonLabel} <span aria-hidden="true">→</span>`;
    startButton.hidden = !showButton;
    message.classList.remove("is-hidden");
  }

  function clearLevelTimers() {
    if (levelTransitionTimeout !== null) window.clearTimeout(levelTransitionTimeout);
    if (levelCountdownInterval !== null) window.clearInterval(levelCountdownInterval);
    if (levelBriefingTimeout !== null) window.clearTimeout(levelBriefingTimeout);
    levelTransitionTimeout = null;
    levelCountdownInterval = null;
    levelBriefingTimeout = null;
  }

  function restartExpedition() {
    clearLevelTimers();
    campaignScore = 0;
    loadLevel(0, false);
    showMessage("Find your way out.", activeLevel.briefing, "Enter Level 1", true);
    startButton.focus();
  }

  function advanceToNextLevel() {
    clearLevelTimers();
    if (activeLevelIndex + 1 >= LEVELS.length) {
      restartExpedition();
      return;
    }

    loadLevel(activeLevelIndex + 1, true);
    showMessage(`LEVEL ${activeLevel.number} — ${activeLevel.name}`, activeLevel.briefing, "", false);
    message.classList.add("level-transition");
    levelBriefingTimeout = window.setTimeout(() => {
      message.classList.remove("level-transition");
      message.classList.add("is-hidden");
      levelBriefingTimeout = null;
      begin();
    }, 2200);
  }

  function showVictoryScreen() {
    const hasNextLevel = activeLevelIndex + 1 < LEVELS.length;
    campaignScore += score;
    running = false;
    updateInteractionUi();
    finished = true;
    victoryTitle.textContent = hasNextLevel
      ? `LEVEL ${activeLevel.number} — VICTORY`
      : "CAMPAIGN VICTORY";
    victoryKicker.textContent = hasNextLevel ? "LEVEL OBJECTIVE COMPLETE" : "FINAL EXTRACTION";
    victoryCopy.textContent = hasNextLevel
      ? `${activeLevel.name} secured. Level ${LEVELS[activeLevelIndex + 1].number} begins automatically; your condition and stamina carry forward.`
      : "You reached extraction and completed the swamp survival campaign.";
    victoryLevelScore.textContent = String(score).padStart(5, "0");
    victoryCampaignScore.textContent = String(campaignScore).padStart(5, "0");
    victoryTime.textContent = formatElapsed(elapsed);
    victorySupplies.textContent = `${collected} / ${TOTAL_SUPPLIES}`;
    victorySupplyTitle.textContent = activeLevel.supplyLegend.toUpperCase() + "S";
    victoryPickups.textContent = `${collectedPickups} / ${TOTAL_FIELD_PICKUPS}`;
    victoryContinueButton.innerHTML = hasNextLevel
      ? `CONTINUE TO LEVEL ${LEVELS[activeLevelIndex + 1].number} <span aria-hidden="true">→</span>`
      : "RESTART EXPEDITION";
    message.classList.add("is-hidden");
    victoryScreen.hidden = false;
    victoryContinueButton.focus();

    if (hasNextLevel) {
      let secondsRemaining = AUTO_ADVANCE_SECONDS;
      victoryCountdown.textContent = `Level ${LEVELS[activeLevelIndex + 1].number} starts in ${secondsRemaining} seconds.`;
      levelCountdownInterval = window.setInterval(() => {
        secondsRemaining--;
        if (secondsRemaining > 0) {
          victoryCountdown.textContent = `Level ${LEVELS[activeLevelIndex + 1].number} starts in ${secondsRemaining} seconds.`;
        } else {
          victoryCountdown.textContent = "Preparing the next level...";
          window.clearInterval(levelCountdownInterval);
          levelCountdownInterval = null;
        }
      }, 1000);
      levelTransitionTimeout = window.setTimeout(advanceToNextLevel, AUTO_ADVANCE_SECONDS * 1000);
    } else {
      victoryCountdown.textContent = "All levels complete.";
    }
  }

  function begin() {
    if (finished) return;
    running = true;
    updateInteractionUi();
    lastFrame = 0;
    if (soundEnabled) setSoundEnabled(true);
    message.classList.add("is-hidden");
    canvas.focus();
    requestAnimationFrame(tick);
  }

  function setSoundEnabled(enabled) {
    soundEnabled = enabled;
    soundButton.setAttribute("aria-pressed", String(enabled));
    soundLabel.textContent = enabled ? "SOUND ON" : "SOUND OFF";

    if (enabled && !audioContext) {
      if (!window.AudioContext) {
        soundEnabled = false;
        soundButton.setAttribute("aria-pressed", "false");
        soundLabel.textContent = "SOUND UNAVAILABLE";
        soundButton.disabled = true;
        return;
      }

      audioContext = new window.AudioContext();
      audioMaster = audioContext.createGain();
      audioMaster.gain.value = 0;
      audioMaster.connect(audioContext.destination);

      for (const [frequency, volume] of [[54, 0.19], [81, 0.07]]) {
        const oscillator = audioContext.createOscillator();
        const voiceGain = audioContext.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        voiceGain.gain.value = volume;
        oscillator.connect(voiceGain);
        voiceGain.connect(audioMaster);
        oscillator.start();
      }
    }

    if (!audioContext) return;
    const now = audioContext.currentTime;
    audioMaster.gain.cancelScheduledValues(now);
    audioMaster.gain.setTargetAtTime(enabled ? 0.28 : 0, now, 0.2);
    if (enabled && audioContext.state === "suspended") audioContext.resume();
  }

  function playTone(frequency, duration, volume, waveform = "sine", delay = 0) {
    if (!soundEnabled || !audioContext) return;
    const now = audioContext.currentTime + delay;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, frequency * 0.72), now + duration);
    envelope.gain.setValueAtTime(volume, now);
    envelope.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(envelope);
    envelope.connect(audioMaster);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  function playPickupSound(type) {
    const notes = {
      berry: [740, 990],
      medkit: [440, 660],
      ration: [540, 810],
      cache: [620, 850],
      fieldkit: [680, 1060],
      recovery: [390, 780],
    }[type];
    if (!notes) return;
    playTone(notes[0], 0.14, 0.11, "triangle");
    playTone(notes[1], 0.19, 0.08, "sine", 0.07);
  }

  function updateAtmosphereAudio(delta) {
    const ambience = activeLevel.ambience;
    if (!running || !soundEnabled || !ambience) return;
    atmosphereSoundTimer -= delta;
    if (atmosphereSoundTimer > 0) return;

    atmosphereSoundTimer = ambience.minInterval + Math.random() * (ambience.maxInterval - ambience.minInterval);
    playTone(ambience.frequency, ambience.duration, ambience.volume, "sine");
    playTone(ambience.echoFrequency, ambience.duration * 0.7, ambience.volume * 0.62, "triangle", 0.18);
  }

  function spawnParticleBurst(x, y, color, count = 10) {
    for (let index = 0; index < count; index++) {
      const angle = Math.PI * 2 * index / count + random() * 0.3;
      const speed = 20 + random() * 44;
      burstParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        age: 0,
        lifetime: 0.35 + random() * 0.32,
        size: random() > 0.65 ? 3 : 2,
        color,
      });
    }
    if (burstParticles.length > 220) burstParticles.splice(0, burstParticles.length - 180);
  }

  function activatedSwitchCount() {
    return worldSwitches.filter((worldSwitch) => worldSwitch.activated).length;
  }

  function isLevelTwoMissionComplete() {
    return collected === TOTAL_SUPPLIES
      && worldSwitches.length > 0
      && activatedSwitchCount() === worldSwitches.length
      && hazardHits < MAX_HAZARD_STRIKES
      && player.stamina > 0;
  }

  function setMissionObjective(name, state, progress) {
    objectiveRows[name].classList.toggle("is-complete", state === "complete");
    objectiveRows[name].classList.toggle("is-warning", state === "warning");
    objectiveRows[name].classList.toggle("is-failed", state === "failed");
    objectiveProgress[name].textContent = progress;
  }

  function updateMissionObjectives() {
    const levelTwo = activeLevelIndex === 1;
    missionObjectives.hidden = !levelTwo;
    if (!levelTwo) return;

    const cellsReady = collected === TOTAL_SUPPLIES;
    const relayCount = activatedSwitchCount();
    const relaysReady = worldSwitches.length > 0 && relayCount === worldSwitches.length;
    const atTower = Math.hypot(player.x - GOAL.x, player.y - GOAL.y) < 40;
    const missionComplete = isLevelTwoMissionComplete() && atTower;
    const staminaPercent = Math.round(player.stamina / getStaminaCapacity() * 100);

    setMissionObjective("cells", cellsReady ? "complete" : "active", `${collected}/${TOTAL_SUPPLIES}`);
    setMissionObjective("switches", relaysReady ? "complete" : "active", `${relayCount}/${worldSwitches.length}`);
    setMissionObjective(
      "hazards",
      hazardHits >= MAX_HAZARD_STRIKES ? "failed" : missionComplete ? "complete" : hazardHits > 0 ? "warning" : "active",
      `${hazardHits}/${MAX_HAZARD_STRIKES}`,
    );
    setMissionObjective(
      "exit",
      player.stamina <= 0 ? "failed" : missionComplete ? "complete" : "active",
      player.stamina <= 0 ? "EMPTY" : missionComplete ? "REACHED" : `${staminaPercent}% LEFT`,
    );
  }

  function updateHud() {
    const health = Math.max(0, Math.round(player.health));
    const stamina = Math.max(0, Math.round(player.stamina));
    const staminaPercent = Math.round(stamina / getStaminaCapacity() * 100);
    healthValue.textContent = `${health}%`;
    staminaValue.textContent = `${staminaPercent}%`;
    healthMeter.style.width = `${health}%`;
    staminaMeter.style.width = `${staminaPercent}%`;
    staminaMeter.parentElement.setAttribute("aria-valuenow", String(staminaPercent));
    healthMeter.style.backgroundColor = health < 30 ? "#e98268" : "#c4ee76";
    staminaMeter.style.backgroundColor = staminaPercent < 25 ? "#e98268" : staminaPercent < 55 ? "#e9b46b" : "#80b4a0";
    let staminaMessage;
    if (player.exhausted) {
      staminaMessage = "EXHAUSTED — REST TO RECOVER";
    } else if (player.atRecoveryPoint) {
      staminaMessage = "REST MARKER — HOLD STILL TO RECOVER";
    } else if (player.currentZone) {
      staminaMessage = `${player.currentZone.label} — ${player.currentZone.staminaDrain} STAMINA/SEC`;
    } else if (player.onDangerRoute) {
      staminaMessage = "GATOR CUT — STAMINA DRAIN +75%";
    } else if (player.inMud && player.sprinting) {
      staminaMessage = "MUD — SPRINT DRAINS MORE";
    } else if (player.inMud && player.walking) {
      staminaMessage = "MUD — MOVEMENT SLOWED";
    } else if (player.sprinting) {
      staminaMessage = "SPRINTING — STAMINA DRAINING";
    } else if (staminaPercent < 25) {
      staminaMessage = "LOW STAMINA — REST SOON";
    } else if (player.walking) {
      staminaMessage = "WALKING";
    } else if (stamina < getStaminaCapacity()) {
      staminaMessage = player.recoveryDelay > 0 ? "CATCHING YOUR BREATH" : "RESTING — RECOVERING";
    } else {
      staminaMessage = "READY — HOLD SHIFT TO SPRINT";
    }
    if (staminaStatus.textContent !== staminaMessage) staminaStatus.textContent = staminaMessage;
    supplyCount.textContent = String(collected);
    pickupCount.textContent = `${collectedPickups}/${TOTAL_FIELD_PICKUPS}`;
    scoreValue.textContent = String(score).padStart(5, "0");
    elapsedTime.textContent = formatElapsed(elapsed);
    updateMissionObjectives();
    if (activeLevelIndex === 1 && hazardHits >= MAX_HAZARD_STRIKES) {
      coordinates.textContent = "MISSION FAILED";
    } else if (activeLevelIndex === 1 && player.stamina <= 0) {
      coordinates.textContent = "STAMINA EMPTY";
    } else if (activeLevelIndex === 1 && collected === TOTAL_SUPPLIES && activatedSwitchCount() < worldSwitches.length) {
      coordinates.textContent = `RELAYS ${activatedSwitchCount()}/${worldSwitches.length}`;
    } else if (collected === TOTAL_SUPPLIES && (activeLevelIndex !== 1 || isLevelTwoMissionComplete())) {
      coordinates.textContent = `${activeLevel.exitLabel.toUpperCase()} OPEN`;
    } else {
      const column = String.fromCharCode(65 + Math.min(7, Math.floor(player.x / (WORLD.width / 8))));
      const row = Math.min(8, Math.floor(player.y / (WORLD.height / 8)) + 1);
      coordinates.textContent = `SECTOR ${column}${row}`;
    }
  }

  function formatElapsed(seconds) {
    const minute = Math.floor(seconds / 60).toString().padStart(2, "0");
    const second = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minute}:${second}`;
  }

  function approach(value, target, amount) {
    if (value < target) return Math.min(value + amount, target);
    return Math.max(value - amount, target);
  }

  function applyStaminaPenalty(amount) {
    player.stamina = Math.max(0, player.stamina - amount);
    player.recoveryDelay = STAMINA_REST_DELAY;
    if (player.stamina === 0) {
      player.exhausted = true;
      player.sprinting = false;
    }
  }

  function isInMud(x, y) {
    return mudPatches.some((patch) => {
      const dx = (x - patch.x) / patch.rx;
      const dy = (y - patch.y) / patch.ry;
      return dx * dx + dy * dy <= 1;
    });
  }

  function getWaterCurrentAt(x, y) {
    for (const current of waterCurrents) {
      const cosine = Math.cos(current.angle);
      const sine = Math.sin(current.angle);
      const dx = x - current.x;
      const dy = y - current.y;
      const localX = dx * cosine + dy * sine;
      const localY = -dx * sine + dy * cosine;
      if ((localX * localX) / (current.rx * current.rx) + (localY * localY) / (current.ry * current.ry) <= 1) {
        return current;
      }
    }
    return null;
  }

  function getWaterCurrentById(id) {
    return waterCurrents.find((current) => current.id === id);
  }

  function pointWithinCapsule(x, y, x1, y1, x2, y2, radius) {
    const segmentX = x2 - x1;
    const segmentY = y2 - y1;
    const lengthSquared = segmentX * segmentX + segmentY * segmentY;
    const projection = Math.max(0, Math.min(1, ((x - x1) * segmentX + (y - y1) * segmentY) / lengthSquared));
    const dx = x - (x1 + projection * segmentX);
    const dy = y - (y1 + projection * segmentY);
    return dx * dx + dy * dy < radius * radius;
  }

  function collidesAt(x, y) {
    for (const pool of pools) {
      if (!pool.depth) continue;
      if (pool.bridgeId && worldSwitches.some((worldSwitch) => worldSwitch.id === pool.bridgeId && worldSwitch.activated)) continue;
      const cosine = Math.cos(pool.rotation);
      const sine = Math.sin(pool.rotation);
      const dx = x - pool.x;
      const dy = y - pool.y;
      const localX = Math.abs(dx * cosine + dy * sine);
      const localY = Math.abs(-dx * sine + dy * cosine);
      const normalized = (localX * localX) / (pool.rx * pool.rx) + (localY * localY) / (pool.ry * pool.ry);
      if (normalized <= 1) return true;

      let low = 0;
      let high = Math.PI / 2;
      for (let iteration = 0; iteration < 10; iteration++) {
        const angle = (low + high) / 2;
        const cosineAngle = Math.cos(angle);
        const sineAngle = Math.sin(angle);
        const derivative = (pool.ry * pool.ry - pool.rx * pool.rx) * sineAngle * cosineAngle
          + pool.rx * localX * sineAngle - pool.ry * localY * cosineAngle;
        if (derivative < 0) low = angle;
        else high = angle;
      }

      const closestX = pool.rx * Math.cos((low + high) / 2);
      const closestY = pool.ry * Math.sin((low + high) / 2);
      if (Math.hypot(localX - closestX, localY - closestY) <= player.radius) return true;
    }

    for (const obstacle of floatingObstacles) {
      const halfLength = obstacle.length / 2;
      const halfX = Math.cos(obstacle.angle) * halfLength;
      const halfY = Math.sin(obstacle.angle) * halfLength;
      if (pointWithinCapsule(
        x,
        y,
        obstacle.x - halfX,
        obstacle.y - halfY,
        obstacle.x + halfX,
        obstacle.y + halfY,
        player.radius + obstacle.width / 2,
      )) return true;
    }

    for (const worldSwitch of worldSwitches) {
      if (worldSwitch.activated || worldSwitch.type === "bridge") continue;
      const { x: barrierX, y: barrierY, angle, length, width } = worldSwitch.barrier;
      const halfLength = length / 2;
      const x1 = barrierX - Math.cos(angle) * halfLength;
      const y1 = barrierY - Math.sin(angle) * halfLength;
      const x2 = barrierX + Math.cos(angle) * halfLength;
      const y2 = barrierY + Math.sin(angle) * halfLength;
      if (pointWithinCapsule(x, y, x1, y1, x2, y2, player.radius + width / 2)) return true;
    }

    const cellX = Math.floor(x / COLLISION_CELL_SIZE);
    const cellY = Math.floor(y / COLLISION_CELL_SIZE);
    for (let offsetY = -1; offsetY <= 1; offsetY++) {
      for (let offsetX = -1; offsetX <= 1; offsetX++) {
        const cell = collisionGrid.get(`${cellX + offsetX},${cellY + offsetY}`);
        if (!cell) continue;
        for (const obstacle of cell) {
          let closestX = obstacle.x;
          let closestY = obstacle.y;
          if (obstacle.x1 !== undefined) {
            const segmentX = obstacle.x2 - obstacle.x1;
            const segmentY = obstacle.y2 - obstacle.y1;
            const lengthSquared = segmentX * segmentX + segmentY * segmentY;
            const projection = Math.max(0, Math.min(1, ((x - obstacle.x1) * segmentX + (y - obstacle.y1) * segmentY) / lengthSquared));
            closestX = obstacle.x1 + projection * segmentX;
            closestY = obstacle.y1 + projection * segmentY;
          }
          const dx = x - closestX;
          const dy = y - closestY;
          const combinedRadius = player.radius + obstacle.radius;
          if (dx * dx + dy * dy < combinedRadius * combinedRadius) return true;
        }
      }
    }
    return false;
  }

  function movePlayer(delta) {
    let horizontal = Number(keys.has("ArrowRight") || keys.has("d") || keys.has("D") || heldDirections.has("right"))
      - Number(keys.has("ArrowLeft") || keys.has("a") || keys.has("A") || heldDirections.has("left"));
    let vertical = Number(keys.has("ArrowDown") || keys.has("s") || keys.has("S") || heldDirections.has("down"))
      - Number(keys.has("ArrowUp") || keys.has("w") || keys.has("W") || heldDirections.has("up"));

    const magnitude = Math.hypot(horizontal, vertical);
    player.inputActive = magnitude > 0;
    if (magnitude > 0) {
      horizontal /= magnitude;
      vertical /= magnitude;
      player.facing = Math.abs(horizontal) > Math.abs(vertical)
        ? (horizontal > 0 ? "right" : "left")
        : (vertical > 0 ? "down" : "up");
    }

    const wantsSprint = magnitude > 0 && (keys.has("Shift") || touchSprinting)
      && player.stamina > 0 && !player.exhausted;
    player.inMud = isInMud(player.x, player.y);
    player.onDangerRoute = isOnDangerRoute(player.x, player.y);
    player.currentZone = getWaterCurrentAt(player.x, player.y);
    const terrainFactor = (player.inMud ? MUD_SPEED_FACTOR : 1)
      * (player.onDangerRoute ? DANGER_ROUTE_SPEED_FACTOR : 1)
      * (player.currentZone ? CURRENT_SPEED_FACTOR : 1);
    const targetSpeed = (player.exhausted ? EXHAUSTED_SPEED : wantsSprint ? SPRINT_SPEED : player.speed) * terrainFactor;
    const currentX = player.currentZone ? player.currentZone.flowX * player.currentZone.strength : 0;
    const currentY = player.currentZone ? player.currentZone.flowY * player.currentZone.strength : 0;
    const targetX = horizontal * targetSpeed + currentX;
    const targetY = vertical * targetSpeed + currentY;
    const acceleration = (magnitude > 0 ? 900 : 1250) * delta;
    player.vx = approach(player.vx, targetX, acceleration);
    player.vy = approach(player.vy, targetY, acceleration);

    const startX = player.x;
    const startY = player.y;
    const nextX = player.x + player.vx * delta;
    if (nextX >= player.radius && nextX <= WORLD.width - player.radius && !collidesAt(nextX, player.y)) {
      player.x = nextX;
    } else {
      player.vx = 0;
    }

    const nextY = player.y + player.vy * delta;
    if (nextY >= player.radius && nextY <= WORLD.height - player.radius && !collidesAt(player.x, nextY)) {
      player.y = nextY;
    } else {
      player.vy = 0;
    }

    const wasOnDangerRoute = player.onDangerRoute;
    player.onDangerRoute = isOnDangerRoute(player.x, player.y);
    if (!wasOnDangerRoute && player.onDangerRoute) playTone(235, 0.13, 0.055, "triangle");
    player.currentZone = getWaterCurrentAt(player.x, player.y);

    const distance = Math.hypot(player.x - startX, player.y - startY);
    player.walking = distance > 0.1;
    player.sprinting = wantsSprint && player.walking;
    if (player.walking) player.walkPhase += distance / 17;
    return distance;
  }

  function registerHazardStrike() {
    if (activeLevelIndex !== 1 || hazardHitCooldown > 0) return;
    hazardHits++;
    hazardHitCooldown = 0.8;
  }

  function updateEnemies(delta) {
    for (const enemy of enemies) {
      const dx = player.x - enemy.x;
      const dy = player.y - enemy.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 225) {
        enemy.angle = Math.atan2(dy, dx);
      } else {
        enemy.angle += Math.sin(elapsed * 1.8 + enemy.phase) * delta * 0.8;
      }

      enemy.x += Math.cos(enemy.angle) * enemy.speed * delta;
      enemy.y += Math.sin(enemy.angle) * enemy.speed * delta;
      enemy.x = Math.max(22, Math.min(WORLD.width - 22, enemy.x));
      enemy.y = Math.max(22, Math.min(WORLD.height - 22, enemy.y));

      const contactDistance = Math.hypot(player.x - enemy.x, player.y - enemy.y);
      if (contactDistance < player.radius + enemy.radius && damageCooldown <= 0) {
        registerHazardStrike();
        player.health = Math.max(0, player.health - 17);
        damageCooldown = 1.05;
        playTone(145, 0.16, 0.13, "triangle");
        playTone(82, 0.22, 0.09, "sawtooth", 0.045);
        spawnParticleBurst(player.x, player.y, "#e5a078", 12);
      }
    }
  }

  function updateWaterHazards(delta) {
    for (const obstacle of floatingObstacles) {
      const current = getWaterCurrentById(obstacle.currentId);
      if (!current) continue;
      obstacle.contactCooldown = Math.max(0, obstacle.contactCooldown - delta);
      obstacle.phase = (obstacle.phase || 0) + delta * 1.4;
      const sway = Math.sin(obstacle.phase) * 5;
      const oldX = obstacle.x;
      const oldY = obstacle.y;
      obstacle.x += obstacle.vx * delta - current.flowY * sway * delta;
      obstacle.y += obstacle.vy * delta + current.flowX * sway * delta;
      const localX = (obstacle.x - current.x) * Math.cos(current.angle)
        + (obstacle.y - current.y) * Math.sin(current.angle);
      const localY = -(obstacle.x - current.x) * Math.sin(current.angle)
        + (obstacle.y - current.y) * Math.cos(current.angle);
      const outside = (localX * localX) / (current.rx * current.rx) + (localY * localY) / (current.ry * current.ry) > 0.82;
      if (outside) {
        obstacle.x = oldX;
        obstacle.y = oldY;
        obstacle.vx *= -1;
        obstacle.vy *= -1;
      }
      obstacle.angle = Math.atan2(obstacle.vy, obstacle.vx);

      const halfLength = obstacle.length / 2;
      const halfX = Math.cos(obstacle.angle) * halfLength;
      const halfY = Math.sin(obstacle.angle) * halfLength;
      if (obstacle.contactCooldown === 0 && pointWithinCapsule(
        player.x,
        player.y,
        obstacle.x - halfX,
        obstacle.y - halfY,
        obstacle.x + halfX,
        obstacle.y + halfY,
        player.radius + obstacle.width / 2 + 2,
      )) {
        obstacle.contactCooldown = 0.8;
        registerHazardStrike();
        applyStaminaPenalty(FLOATING_OBSTACLE_STAMINA_PENALTY);
        playTone(190, 0.12, 0.07, "triangle");
        spawnParticleBurst(player.x, player.y, "#92c5d6", 6);
      }
    }

    for (const creature of waterCreatures) {
      const current = getWaterCurrentById(creature.currentId);
      if (!current) continue;
      creature.contactCooldown = Math.max(0, creature.contactCooldown - delta);
      creature.phase += delta * 2.2;
      const sway = Math.sin(creature.phase) * 7;
      const oldX = creature.x;
      const oldY = creature.y;
      creature.x += creature.vx * delta - current.flowY * sway * delta;
      creature.y += creature.vy * delta + current.flowX * sway * delta;
      const localX = (creature.x - current.x) * Math.cos(current.angle)
        + (creature.y - current.y) * Math.sin(current.angle);
      const localY = -(creature.x - current.x) * Math.sin(current.angle)
        + (creature.y - current.y) * Math.cos(current.angle);
      const outside = (localX * localX) / (current.rx * current.rx) + (localY * localY) / (current.ry * current.ry) > 0.78;
      if (outside) {
        creature.x = oldX;
        creature.y = oldY;
        creature.vx *= -1;
        creature.vy *= -1;
      }
      creature.angle = Math.atan2(creature.vy, creature.vx);

      if (creature.contactCooldown === 0
        && Math.hypot(player.x - creature.x, player.y - creature.y) < player.radius + creature.radius) {
        creature.contactCooldown = 1.1;
        registerHazardStrike();
        applyStaminaPenalty(WATER_CREATURE_STAMINA_PENALTY);
        player.health = Math.max(0, player.health - WATER_CREATURE_HEALTH_PENALTY);
        damageCooldown = Math.max(damageCooldown, 0.55);
        playTone(125, 0.18, 0.1, "sawtooth");
        spawnParticleBurst(player.x, player.y, "#74d7ce", 10);
      }
    }
  }

  function collectSupplies() {
    for (const supply of supplies) {
      if (supply.found || Math.hypot(player.x - supply.x, player.y - supply.y) > 27) continue;
      supply.found = true;
      collected++;
      player.stamina = Math.min(getStaminaCapacity(), player.stamina + 20);
      score += 250;
      if (player.exhausted && player.stamina >= EXHAUSTION_RECOVERY_THRESHOLD) player.exhausted = false;
      playPickupSound("cache");
      spawnParticleBurst(supply.x, supply.y, "#d3ee84", 14);
      pickupEffects.push({ x: supply.x, y: supply.y, color: "#d3ee84", title: activeLevel.supplyRewardTitle, age: 0 });
      if (collected === TOTAL_SUPPLIES) {
        playTone(850, 0.42, 0.13, "triangle");
        playTone(1120, 0.5, 0.075, "sine", 0.12);
        coordinates.textContent = `${activeLevel.exitLabel.toUpperCase()} OPEN`;
      }
    }
  }

  function collectFieldItems() {
    for (const pickup of collectibles) {
      if (pickup.found || Math.hypot(player.x - pickup.x, player.y - pickup.y) > 25) continue;
      const reward = FIELD_ITEM_REWARDS[pickup.type];
      pickup.found = true;
      collectedPickups++;
      player.stamina = Math.min(getStaminaCapacity(), player.stamina + reward.stamina);
      player.health = Math.min(100, player.health + reward.health);
      score += reward.points;
      if (player.exhausted && player.stamina >= EXHAUSTION_RECOVERY_THRESHOLD) player.exhausted = false;
      playPickupSound(pickup.type);
      spawnParticleBurst(pickup.x, pickup.y, reward.color, 10);
      pickupEffects.push({ x: pickup.x, y: pickup.y, color: reward.color, title: reward.title, age: 0 });
    }
  }

  function updateRecoveryPoints(delta) {
    player.atRecoveryPoint = false;
    for (const point of recoveryPoints) {
      if (point.used) continue;
      const nearby = Math.hypot(player.x - point.x, player.y - point.y) <= 32;
      if (!nearby) {
        point.progress = 0;
        continue;
      }
      if (player.inputActive || player.walking) {
        point.progress = 0;
        continue;
      }

      player.atRecoveryPoint = true;
      point.progress = Math.min(RECOVERY_HOLD_TIME, point.progress + delta);
      if (point.progress < RECOVERY_HOLD_TIME) continue;
      point.used = true;
      player.stamina = Math.min(getStaminaCapacity(), player.stamina + 38);
      player.health = Math.min(100, player.health + 12);
      if (player.exhausted && player.stamina >= EXHAUSTION_RECOVERY_THRESHOLD) player.exhausted = false;
      score += 100;
      playPickupSound("recovery");
      spawnParticleBurst(point.x, point.y, "#a9e3be", 16);
      pickupEffects.push({ x: point.x, y: point.y, color: "#a9e3be", title: "REST +100", age: 0 });
      player.atRecoveryPoint = false;
    }
  }

  function interactWithNearbySwitch() {
    if (!interactionPressed) return;
    interactionPressed = false;

    let nearestSwitch = null;
    let nearestDistance = 60;
    for (const worldSwitch of worldSwitches) {
      if (worldSwitch.activated) continue;
      const distance = Math.hypot(player.x - worldSwitch.x, player.y - worldSwitch.y);
      if (distance < nearestDistance) {
        nearestSwitch = worldSwitch;
        nearestDistance = distance;
      }
    }
    if (!nearestSwitch) return;

    const activationCost = activeLevel.switchActivationCost || 0;
    if (player.stamina < activationCost) {
      pickupEffects.push({
        x: player.x,
        y: player.y,
        color: "#e9b46b",
        title: `NEED ${activationCost} STAMINA`,
        age: 0,
      });
      playTone(190, 0.12, 0.06, "triangle");
      return;
    }

    if (activationCost > 0) applyStaminaPenalty(activationCost);
    nearestSwitch.activated = true;
    const color = nearestSwitch.type === "bridge" ? "#a6e9ff"
      : nearestSwitch.type === "gate" ? "#b39cff" : "#b7edaa";
    playTone(420, 0.18, 0.11, "triangle");
    playTone(760, 0.26, 0.08, "sine", 0.09);
    spawnParticleBurst(nearestSwitch.x, nearestSwitch.y, color, 18);
    pickupEffects.push({
      x: nearestSwitch.x,
      y: nearestSwitch.y,
      color,
      title: nearestSwitch.activeLabel,
      age: 0,
    });
  }

  function update(delta) {
    elapsed += delta;
    updateAtmosphereAudio(delta);
    damageCooldown = Math.max(0, damageCooldown - delta);
    hazardHitCooldown = Math.max(0, hazardHitCooldown - delta);
    for (let index = pickupEffects.length - 1; index >= 0; index--) {
      pickupEffects[index].age += delta;
      if (pickupEffects[index].age >= 1.15) pickupEffects.splice(index, 1);
    }
    for (let index = burstParticles.length - 1; index >= 0; index--) {
      const particle = burstParticles[index];
      particle.age += delta;
      if (particle.age >= particle.lifetime) {
        burstParticles.splice(index, 1);
        continue;
      }
      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      particle.vy += 12 * delta;
      particle.vx *= Math.pow(0.94, delta * 60);
    }
    interactWithNearbySwitch();
    updateWaterHazards(delta);
    const distanceMoved = movePlayer(delta);
    if (distanceMoved > 0.1) {
      player.recoveryDelay = STAMINA_REST_DELAY;
      const drain = (player.sprinting ? SPRINT_STAMINA_DRAIN : WALK_STAMINA_DRAIN)
        * (player.inMud ? MUD_STAMINA_FACTOR : 1)
        * (player.onDangerRoute ? DANGER_ROUTE_STAMINA_FACTOR : 1)
        + (player.currentZone ? player.currentZone.staminaDrain : 0);
      player.stamina = Math.max(0, player.stamina - delta * drain);
      if (player.stamina === 0) {
        player.exhausted = true;
        player.sprinting = false;
      }
    } else if (player.currentZone) {
      player.recoveryDelay = STAMINA_REST_DELAY;
      player.stamina = Math.max(0, player.stamina - delta * player.currentZone.staminaDrain);
      if (player.stamina === 0) player.exhausted = true;
    } else if (player.inputActive) {
      player.recoveryDelay = STAMINA_REST_DELAY;
    } else {
      player.recoveryDelay = Math.max(0, player.recoveryDelay - delta);
      if (player.recoveryDelay === 0) {
        player.stamina = Math.min(getStaminaCapacity(), player.stamina + delta * STAMINA_RECOVERY_RATE);
        if (player.exhausted && player.stamina >= EXHAUSTION_RECOVERY_THRESHOLD) player.exhausted = false;
      }
    }
    updateEnemies(delta);
    collectSupplies();
    collectFieldItems();
    updateRecoveryPoints(delta);

    if (player.health <= 0) {
      running = false;
      finished = true;
      playTone(82, 0.65, 0.17, "triangle");
      spawnParticleBurst(player.x, player.y, "#d9826a", 16);
      showMessage("The marsh takes you.", `${activeLevel.name} ended with ${collected} of ${TOTAL_SUPPLIES} objectives recovered. Level score: ${score}. Campaign score: ${campaignScore + score}.`, "Restart campaign", true);
    } else if (activeLevelIndex === 1 && hazardHits >= MAX_HAZARD_STRIKES) {
      running = false;
      finished = true;
      showMessage("The marsh overwhelms you.", `You took ${MAX_HAZARD_STRIKES} hazard strikes. Restart the campaign and keep clear of the stalkers, debris, and swimmers.`, "Restart campaign", true);
    } else if (activeLevelIndex === 1 && player.stamina <= 0) {
      running = false;
      finished = true;
      showMessage("Stamina depleted.", "The tower is still out of reach. Restart the campaign and conserve your reserve for the currents and relays.", "Restart campaign", true);
    } else if (
      (activeLevelIndex === 1 ? isLevelTwoMissionComplete() : collected === TOTAL_SUPPLIES)
      && Math.hypot(player.x - GOAL.x, player.y - GOAL.y) < 40
    ) {
      score += 500;
      playTone(740, 0.55, 0.16, "triangle");
      playTone(980, 0.7, 0.09, "sine", 0.14);
      spawnParticleBurst(GOAL.x, GOAL.y, activeLevel.palette.particles[0], 24);
      showVictoryScreen();
    }
    updateHud();
  }

  function isVisible(x, y, padding = 36) {
    return x + padding >= camera.x && x - padding <= camera.x + frameWidth / Math.max(frameWidth / 620, frameHeight / 410)
      && y + padding >= camera.y && y - padding <= camera.y + frameHeight / Math.max(frameWidth / 620, frameHeight / 410);
  }

  function drawBackground(time) {
    const scale = Math.max(frameWidth / 620, frameHeight / 410);
    const visibleWidth = frameWidth / scale;
    const visibleHeight = frameHeight / scale;
    context.imageSmoothingEnabled = false;
    context.drawImage(
      terrainLayer,
      camera.x, camera.y, visibleWidth, visibleHeight,
      camera.x, camera.y, visibleWidth, visibleHeight,
    );

    for (const pool of pools) {
      if (!isVisible(pool.x, pool.y, pool.rx + 20)) continue;
      context.save();
      context.translate(pool.x, pool.y);
      context.rotate(pool.rotation);
      const waterColors = activeLevel.palette.water;
      for (let ripple = 0; ripple < (activeLevel.night ? 5 : 4); ripple++) {
        const phase = time * (0.8 + ripple * 0.13) + pool.phase + ripple * 2.1;
        const x = Math.round((Math.sin(phase) * pool.rx * 0.43) / 3) * 3;
        const y = Math.round((Math.cos(phase * 0.8) * pool.ry * 0.32) / 3) * 3;
        const shimmer = 0.5 + Math.sin(phase * 1.7) * 0.5;
        const width = 7 + ripple * 3 + Math.round(shimmer * 4);
        const ripples = waterColors
          ? (pool.depth ? waterColors.deepRipples : waterColors.shallowRipples)
          : pool.depth
            ? ["rgba(169, 205, 190, .62)", "rgba(102, 166, 164, .46)"]
            : ["rgba(207, 220, 159, .68)", "rgba(117, 180, 145, .52)"];
        context.fillStyle = ripples[ripple === 0 ? 0 : 1];
        context.globalAlpha = 0.55 + shimmer * 0.45;
        context.fillRect(x, y, width, 2);
        context.fillStyle = "rgba(14, 43, 39, .65)";
        context.fillRect(x + 3, y + 3, width - 3, 2);
      }
      context.globalAlpha = 0.35 + (0.5 + Math.sin(time * 1.15 + pool.phase) * 0.5) * 0.3;
      context.fillStyle = waterColors
        ? waterColors.reflection
        : pool.depth ? "rgba(180, 218, 202, .5)" : "rgba(222, 229, 160, .55)";
      context.fillRect(
        Math.round((Math.sin(time * 0.62 + pool.phase) * pool.rx * 0.28) / 3) * 3,
        Math.round((Math.cos(time * 0.48 + pool.phase) * pool.ry * 0.18) / 3) * 3,
        15,
        2,
      );

      const bubblePhase = time * 0.9 + pool.phase;
      if (Math.sin(bubblePhase) > 0.84) {
        context.fillStyle = waterColors ? waterColors.bubble : "rgba(194, 219, 154, .7)";
        context.fillRect(Math.round(Math.cos(bubblePhase * 2) * pool.rx * 0.3), Math.round(Math.sin(bubblePhase * 3) * pool.ry * 0.3), 3, 3);
      }
      context.restore();
    }

    drawCurrentIndicators(time);

    for (const patch of mudPatches) {
      if (!isVisible(patch.x, patch.y, patch.rx)) continue;
      const bubble = Math.sin(time * 1.25 + patch.phase);
      if (bubble > 0.93) {
        const x = Math.round((patch.x + Math.cos(time + patch.phase) * patch.rx * 0.42) / 3) * 3;
        const y = Math.round((patch.y + Math.sin(time * 0.7 + patch.phase) * patch.ry * 0.38) / 3) * 3;
        context.fillStyle = activeLevel.night ? "rgba(162, 197, 230, .7)" : "rgba(190, 160, 96, .7)";
        context.fillRect(x, y, 4, 2);
        context.fillStyle = activeLevel.night ? "rgba(21, 33, 54, .82)" : "rgba(39, 39, 27, .72)";
        context.fillRect(x + 3, y + 2, 5, 2);
      }
    }
  }

  function drawCurrentIndicators(time) {
    for (const current of waterCurrents) {
      if (!isVisible(current.x, current.y, current.rx + 18)) continue;
      const direction = Math.atan2(current.flowY, current.flowX);
      context.save();
      context.translate(current.x, current.y);
      context.rotate(direction);
      context.globalAlpha = 0.48 + Math.sin(time * 2.4 + current.phase) * 0.12;
      context.strokeStyle = activeLevel.night ? "#8de1ee" : "#b8e4ba";
      context.fillStyle = context.strokeStyle;
      context.lineWidth = 2;
      for (let streak = 0; streak < 3; streak++) {
        const x = ((time * 24 + streak * 28 + current.phase * 9) % 70) - 35;
        const y = (streak - 1) * 12;
        context.beginPath();
        context.moveTo(x - 18, y);
        context.lineTo(x + 10, y);
        context.lineTo(x + 4, y - 5);
        context.moveTo(x + 10, y);
        context.lineTo(x + 4, y + 5);
        context.stroke();
      }
      context.restore();
    }
  }

  function drawWaterHazards(time) {
    for (const obstacle of floatingObstacles) {
      if (!isVisible(obstacle.x, obstacle.y, obstacle.length + 12)) continue;
      const bob = Math.sin(time * 2 + obstacle.phase) * 1.5;
      context.save();
      context.translate(Math.round(obstacle.x), Math.round(obstacle.y + bob));
      context.rotate(obstacle.angle);
      context.fillStyle = "rgba(2, 8, 18, .65)";
      context.fillRect(-obstacle.length / 2 + 3, -obstacle.width / 2 + 5, obstacle.length, obstacle.width);
      context.fillStyle = activeLevel.night ? "#29364b" : "#514a37";
      context.fillRect(-obstacle.length / 2, -obstacle.width / 2, obstacle.length, obstacle.width);
      context.fillStyle = activeLevel.night ? "#62728a" : "#827352";
      context.fillRect(-obstacle.length / 2 + 4, -obstacle.width / 2 + 2, obstacle.length - 8, Math.max(2, obstacle.width * 0.34));
      context.fillStyle = activeLevel.night ? "#8fc7d1" : "#9c9872";
      context.fillRect(-obstacle.length / 2 + 5, obstacle.width / 2 - 3, obstacle.length - 10, 2);
      context.restore();
    }

    for (const creature of waterCreatures) {
      if (!isVisible(creature.x, creature.y, creature.radius + 14)) continue;
      const ripple = 0.55 + Math.sin(time * 4 + creature.phase) * 0.24;
      const bob = Math.sin(time * 3 + creature.phase) * 2;
      context.save();
      context.globalAlpha = ripple;
      context.strokeStyle = activeLevel.night ? "rgba(117, 219, 224, .8)" : "rgba(155, 218, 183, .7)";
      context.lineWidth = 1;
      context.beginPath();
      context.ellipse(creature.x, creature.y + 3, creature.radius + 7, creature.radius * 0.55, 0, 0, Math.PI * 2);
      context.stroke();
      context.translate(Math.round(creature.x), Math.round(creature.y + bob));
      context.rotate(creature.angle);
      context.fillStyle = activeLevel.night ? "#1e5865" : "#315c50";
      context.beginPath();
      context.moveTo(creature.radius + 5, 0);
      context.lineTo(creature.radius - 3, -creature.radius * 0.62);
      context.lineTo(-creature.radius + 1, -creature.radius * 0.48);
      context.lineTo(-creature.radius - 5, 0);
      context.lineTo(-creature.radius + 1, creature.radius * 0.48);
      context.lineTo(creature.radius - 3, creature.radius * 0.62);
      context.closePath();
      context.fill();
      context.fillStyle = activeLevel.night ? "#9af0dc" : "#d7d889";
      context.fillRect(creature.radius - 1, -3, 3, 3);
      context.fillRect(creature.radius - 1, 2, 3, 3);
      context.fillStyle = "#071421";
      context.fillRect(creature.radius, -2, 1, 1);
      context.fillRect(creature.radius, 3, 1, 1);
      context.restore();
    }
  }

  function drawTree(tree, time) {
    const defaultShades = [
      ["#31563a", "#426c41", "#63884a", "#a9ba62"],
      ["#365a3b", "#4b7445", "#6d914c", "#b2be68"],
      ["#3b5d3b", "#537947", "#77954e", "#c0c36d"],
      ["#2f533a", "#416b43", "#61874b", "#9fb85e"],
    ];
    const shades = activeLevel.palette.canopyShades
      ? activeLevel.palette.canopyShades[tree.tint]
      : defaultShades[tree.tint];
    const x = Math.round(tree.x / 3) * 3;
    const sway = Math.round(Math.sin(time * 1.35 + tree.phase) * 1.5) * 2;
    const size = Math.round(tree.size / 3) * 3;

    context.fillStyle = "rgba(12, 24, 18, .38)";
    context.fillRect(x - size + 3, tree.y - size * 0.12 + 6, size * 2, Math.max(6, size * 0.65));
    context.fillStyle = "#473c29";
    context.fillRect(x - 3, tree.y - 2, 6, 14);
    context.fillRect(x - 6, tree.y + 7, 4, 5);
    context.fillRect(x + 3, tree.y + 8, 4, 5);

    context.fillStyle = shades[0];
    context.fillRect(x - size + sway, tree.y - size * 0.45, size * 2, size * 1.15);
    context.fillRect(x - size * 0.7 + sway, tree.y - size * 0.85, size * 1.4, size * 0.7);
    context.fillRect(x - size * 0.6 + sway, tree.y + size * 0.42, size * 1.2, size * 0.3);
    context.fillStyle = shades[1];
    context.fillRect(x - size * 0.8 + sway, tree.y - size * 0.5, size * 1.6, size * 0.78);
    context.fillRect(x - size * 0.48 + sway, tree.y - size * 0.72, size * 0.96, size * 0.34);
    context.fillStyle = shades[2];
    context.fillRect(x - size * 0.52 + sway, tree.y - size * 0.38, size * 0.36, size * 0.32);
    context.fillRect(x + size * 0.16 + sway, tree.y - size * 0.2, size * 0.32, size * 0.3);
    context.fillStyle = shades[3];
    context.fillRect(x - size * 0.38 + sway, tree.y - size * 0.62, 5, 4);
    context.fillRect(x + size * 0.22 + sway, tree.y - size * 0.45, 4, 3);
  }

  function drawDeadTree(tree, time) {
    const shades = activeLevel.palette.deadTreeShades || ["#292c25", "#454538", "#6a6548", "#a0a85c"];
    const scale = tree.size / 30;
    context.save();
    context.translate(Math.round(tree.x / 3) * 3, Math.round(tree.y / 3) * 3);
    context.rotate(tree.angle);
    context.fillStyle = "rgba(4, 10, 7, .56)";
    context.beginPath();
    context.ellipse(2, 4, 15 * scale, 6 * scale, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = shades[0];
    context.fillRect(-5 * scale, -13 * scale, 10 * scale, 19 * scale);
    context.fillRect(-3 * scale, -30 * scale, 6 * scale, 20 * scale);
    context.fillRect(-2 * scale, -40 * scale, 4 * scale, 13 * scale);
    context.fillRect(-3 * scale, -28 * scale, -19 * scale, 4 * scale);
    context.fillRect(-22 * scale, -36 * scale, 4 * scale, 12 * scale);
    context.fillRect(2 * scale, -25 * scale, 18 * scale, 4 * scale);
    context.fillRect(18 * scale, -34 * scale, 4 * scale, 13 * scale);
    context.fillRect(-4 * scale, -18 * scale, -13 * scale, 4 * scale);
    context.fillStyle = shades[1];
    context.fillRect(-2 * scale, -37 * scale, 3 * scale, 12 * scale);
    context.fillRect(4 * scale, -12 * scale, 2 * scale, 12 * scale);
    context.fillRect(-17 * scale, -27 * scale, 10 * scale, 2 * scale);
    context.fillRect(8 * scale, -24 * scale, 10 * scale, 2 * scale);
    if (Math.sin(time * 1.8 + tree.phase) > 0.35) {
      context.shadowColor = shades[3];
      context.shadowBlur = 7;
      context.fillStyle = shades[3];
      context.fillRect(-4 * scale, -19 * scale, 3 * scale, 2 * scale);
      context.fillRect(5 * scale, -31 * scale, 2 * scale, 2 * scale);
    }
    context.restore();
  }

  function drawRuin(ruin, time) {
    const shades = activeLevel.palette.ruinShades || ["#343b2b", "#5c6040", "#9baa5b"];
    const scale = ruin.scale || 1;
    const glyphPulse = 0.55 + Math.sin(time * 2.3 + ruin.phase) * 0.25;
    context.save();
    context.translate(Math.round(ruin.x / 3) * 3, Math.round(ruin.y / 3) * 3);
    context.rotate(ruin.rotation || 0);
    context.scale(scale, scale);
    context.fillStyle = "rgba(3, 10, 7, .58)";
    context.beginPath();
    context.ellipse(2, 7, 42, 20, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = shades[0];
    context.fillRect(-36, -14, 25, 13);
    context.fillRect(-6, -20, 27, 13);
    context.fillRect(25, -8, 21, 13);
    context.fillRect(-28, 13, 24, 11);
    context.fillRect(8, 14, 31, 11);
    context.fillStyle = shades[1];
    context.fillRect(-34, -18, 19, 5);
    context.fillRect(-2, -24, 20, 5);
    context.fillRect(28, -12, 16, 5);
    context.fillRect(-24, 9, 18, 5);
    context.fillRect(12, 10, 24, 5);
    context.fillStyle = shades[0];
    context.fillRect(-23, -35, 12, 23);
    context.fillRect(14, -32, 13, 17);
    context.fillRect(-28, -38, 22, 6);
    context.fillRect(11, -36, 20, 6);
    context.fillStyle = shades[2];
    context.fillRect(-20, -32, 3, 10);
    context.fillRect(17, -29, 3, 9);
    context.globalAlpha = glyphPulse;
    context.shadowColor = activeLevel.palette.particles[0];
    context.shadowBlur = 10;
    context.strokeStyle = activeLevel.palette.particles[0];
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-8, -3);
    context.lineTo(0, -11);
    context.lineTo(8, -3);
    context.lineTo(0, 6);
    context.closePath();
    context.stroke();
    context.fillStyle = shades[2];
    context.fillRect(-2, -4, 4, 4);
    context.restore();
  }

  function drawGrassBlade(x, y, height, phase, tint, time, blade) {
    const greens = activeLevel.palette.grass;
    const wind = Math.sin(time * 0.7 + x * 0.004 + y * 0.003);
    const sway = Math.round(
      Math.sin(time * 2.1 + phase + blade * 0.7) * (1 + blade * 0.4) + wind * 1.3,
    ) * 2;
    const rise = Math.round(height / 3) * 3;
    const baseX = Math.round(x / 3) * 3 + (blade - 1) * 3;
    const baseY = Math.round(y / 3) * 3;
    context.fillStyle = greens[tint];
    context.fillRect(baseX, baseY - rise + 3, 3, rise - 3);
    context.fillRect(baseX + sway, baseY - rise, 3, 5);
    context.fillRect(baseX + sway - 3, baseY - rise + 5, 3, 3);
    context.fillStyle = greens[(tint + 1) % greens.length];
    context.fillRect(baseX + sway - 3, baseY - rise + 5, 3, 2);
  }

  function drawGrassClump(clump, time) {
    context.fillStyle = "rgba(22, 38, 25, .48)";
    context.fillRect(Math.round(clump.x / 3) * 3 - 4, Math.round(clump.y / 3) * 3 - 1, 12, 4);
    for (let blade = 0; blade < 3; blade++) {
      drawGrassBlade(clump.x, clump.y, clump.height * (0.7 + blade * 0.16), clump.phase, clump.tint, time, blade);
    }
  }

  function drawReed(reed, time) {
    const greens = activeLevel.palette.reedShades || ["#557b45", "#688747", "#789052"];
    const baseColor = activeLevel.palette.reedBase || "#263e2b";
    const flowerColor = activeLevel.palette.reedFlower || "#79523a";
    const tipColor = activeLevel.palette.reedTip || "#91a05a";
    const x = Math.round(reed.x / 3) * 3;
    const y = Math.round(reed.y / 3) * 3;
    const height = Math.round(reed.height / 3) * 3;
    const sway = Math.round(Math.sin(time * 1.7 + reed.phase) * 1.5) * 2;
    context.fillStyle = baseColor;
    context.fillRect(x - 5, y - 2, 13, 4);
    for (let stalk = 0; stalk < 3; stalk++) {
      const stalkX = x + (stalk - 1) * 4 + sway;
      const stalkHeight = height * (stalk === 1 ? 1 : 0.72);
      context.fillStyle = greens[reed.tint];
      context.fillRect(stalkX, y - stalkHeight, 2, stalkHeight);
      context.fillStyle = stalk === 1 ? flowerColor : tipColor;
      context.fillRect(stalkX - (stalk === 1 ? 1 : 3), y - stalkHeight - 4, stalk === 1 ? 4 : 7, 4);
      context.fillStyle = greens[(reed.tint + 1) % greens.length];
      context.fillRect(stalkX - 6 + sway, y - stalkHeight * 0.55, 7, 2);
      context.fillRect(stalkX + 1 + sway, y - stalkHeight * 0.35, 7, 2);
    }
  }

  function drawStone(stone, time) {
    const defaultShades = [
      ["#343f36", "#566051", "#78806b"],
      ["#39433b", "#616856", "#909179"],
      ["#343d3a", "#53635a", "#7d8978"],
    ];
    const gray = activeLevel.palette.stoneShades
      ? activeLevel.palette.stoneShades[stone.tint]
      : defaultShades[stone.tint];
    const x = Math.round(stone.x / 3) * 3;
    const y = Math.round(stone.y / 3) * 3;
    const size = Math.max(6, Math.round(stone.size / 3) * 3);
    context.fillStyle = "rgba(15, 27, 21, .4)";
    context.fillRect(x - size / 2 + 2, y - 1, size + 3, Math.max(4, size * 0.55));
    context.fillStyle = gray[0];
    context.fillRect(x - size / 2, y - size * 0.35, size, size * 0.8);
    context.fillRect(x - size * 0.32, y - size * 0.6, size * 0.62, size * 0.3);
    context.fillStyle = gray[1];
    context.fillRect(x - size * 0.32, y - size * 0.35, size * 0.64, size * 0.4);
    context.fillStyle = gray[2];
    context.fillRect(x - size * 0.2, y - size * 0.48, Math.max(3, size * 0.3), 2);
    if (Math.sin(time * 0.7 + stone.x) > 0.997) {
      context.fillStyle = "rgba(204, 222, 164, .8)";
      context.fillRect(x - 1, y - 3, 3, 2);
    }
  }

  function drawLog(log, time) {
    const defaultShades = [
      ["#403b2c", "#705a39", "#9b7948", "#677747"],
      ["#393b30", "#65523a", "#8d7046", "#74864c"],
      ["#493e2e", "#765c3a", "#a0804d", "#73854c"],
    ];
    const barks = activeLevel.palette.logShades
      ? activeLevel.palette.logShades[log.tint]
      : defaultShades[log.tint];
    const length = Math.round(log.length / 3) * 3;
    const width = Math.max(6, Math.round(log.width / 3) * 3);
    const half = length / 2;
    const sway = Math.sin(time * 0.55 + log.x) > 0.97 ? 1 : 0;
    context.save();
    context.translate(Math.round(log.x / 3) * 3, Math.round(log.y / 3) * 3);
    context.rotate(log.angle);
    context.fillStyle = "rgba(25, 35, 24, .38)";
    context.fillRect(-half + 3, -width * 0.25 + 5, length, width + 3);
    context.fillStyle = barks[0];
    context.fillRect(-half, -width / 2, length, width);
    context.fillStyle = barks[1];
    context.fillRect(-half + 3, -width / 2 + 2, length - 6, Math.max(3, width - 5));
    for (let stripe = -half + 9; stripe < half - 3; stripe += 12) {
      context.fillStyle = stripe % 2 === 0 ? barks[2] : barks[0];
      context.fillRect(stripe + sway, -width / 2 + 2, 3, Math.max(3, width - 4));
    }
    context.fillStyle = barks[0];
    context.fillRect(-half, -width / 2, 6, width);
    context.fillRect(half - 6, -width / 2, 6, width);
    context.fillStyle = "#b39a69";
    context.fillRect(-half + 2, -2, 3, 4);
    context.fillRect(half - 5, -2, 3, 4);
    context.fillStyle = barks[3];
    context.fillRect(-half * 0.42, -width / 2 - 1, 12, 3);
    context.fillRect(half * 0.18 + sway, width / 2 - 2, 9, 3);
    context.restore();
  }

  function drawFog(time) {
    context.save();
    context.globalCompositeOperation = "screen";
    for (let bank = 0; bank < 4; bank++) {
      const drift = (time * (12 + bank * 3) + bank * 390) % (WORLD.width + 460);
      const x = drift - 230;
      const y = 180 + bank * 235 + Math.sin(time * 0.22 + bank * 1.6) * 38;
      if (!isVisible(x, y, 220)) continue;
      const width = 230 + bank * 20;
      const fog = context.createRadialGradient(x, y, 8, x, y, width);
      const fogStops = activeLevel.palette.fogStops
        || ["rgba(174, 202, 166, .105)", "rgba(150, 182, 151, .055)"];
      fog.addColorStop(0, fogStops[0]);
      fog.addColorStop(0.5, fogStops[1]);
      fog.addColorStop(1, "rgba(150, 182, 151, 0)");
      context.fillStyle = fog;
      context.fillRect(x - width, y - 52, width * 2, 104);
    }
    context.restore();
  }

  function drawNightShadows() {
    context.save();
    context.fillStyle = "rgba(1, 5, 17, .42)";
    for (const tree of trees) {
      if (!isVisible(tree.x, tree.y, tree.size * 3)) continue;
      const size = tree.size;
      context.beginPath();
      context.moveTo(tree.x - size * 0.68, tree.y + size * 0.3);
      context.lineTo(tree.x + size * 0.68, tree.y + size * 0.3);
      context.lineTo(tree.x - size * 0.75, tree.y + size * 2.8);
      context.lineTo(tree.x - size * 2.3, tree.y + size * 2.5);
      context.closePath();
      context.fill();
    }
    context.restore();
  }

  function drawNightAtmosphere(time) {
    const scale = Math.max(frameWidth / 620, frameHeight / 410);
    const visibleWidth = frameWidth / scale;
    const visibleHeight = frameHeight / scale;
    const moonlight = activeLevel.moonlight || {};
    const moonX = camera.x + visibleWidth * (moonlight.moonX || 0.76) + Math.sin(time * 0.045) * 22;
    const moonY = camera.y + visibleHeight * (moonlight.moonY || 0.16);
    const radius = Math.max(260, visibleWidth * 0.68);

    context.save();
    context.fillStyle = moonlight.shade || "rgba(3, 8, 27, .56)";
    context.fillRect(camera.x, camera.y, visibleWidth, visibleHeight);
    context.globalCompositeOperation = "screen";
    const moonGlow = context.createRadialGradient(moonX, moonY, 3, moonX, moonY, radius);
    const glowColors = moonlight.glow || ["rgba(132, 177, 235, .27)", "rgba(92, 139, 202, .13)", "rgba(60, 103, 167, 0)"];
    moonGlow.addColorStop(0, glowColors[0]);
    moonGlow.addColorStop(0.35, glowColors[1]);
    moonGlow.addColorStop(1, glowColors[2]);
    context.fillStyle = moonGlow;
    context.fillRect(camera.x, camera.y, visibleWidth, visibleHeight);
    context.globalCompositeOperation = "source-over";
    context.globalAlpha = 0.88;
    context.fillStyle = moonlight.disk || "#cbdcf5";
    context.shadowColor = moonlight.disk || "#cbdcf5";
    context.shadowBlur = 28;
    context.beginPath();
    context.arc(moonX, moonY, 20, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;
    context.globalAlpha = 0.24;
    context.fillStyle = "#557392";
    context.beginPath();
    context.arc(moonX - 6, moonY - 5, 5, 0, Math.PI * 2);
    context.arc(moonX + 7, moonY + 6, 3, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawMysticLightning(time) {
    const lightning = activeLevel.lightning;
    if (!lightning) return;
    const phase = time % lightning.interval;
    const firstFlash = Math.max(0, 1 - Math.abs(phase - 0.2) / 0.08);
    const secondFlash = Math.max(0, 1 - Math.abs(phase - 0.42) / 0.065) * 0.62;
    const intensity = Math.max(firstFlash, secondFlash);
    if (intensity < 0.01) return;

    const scale = Math.max(frameWidth / 620, frameHeight / 410);
    const visibleWidth = frameWidth / scale;
    const visibleHeight = frameHeight / scale;
    context.save();
    context.globalAlpha = intensity * 0.2;
    context.fillStyle = lightning.flashColor;
    context.fillRect(camera.x, camera.y, visibleWidth, visibleHeight);
    context.globalCompositeOperation = "screen";
    context.globalAlpha = intensity;
    context.strokeStyle = lightning.boltColor;
    context.shadowColor = lightning.boltColor;
    context.shadowBlur = 16;
    context.lineWidth = 2;

    for (let bolt = 0; bolt < 2; bolt++) {
      const startX = camera.x + visibleWidth * (0.28 + bolt * 0.43);
      let x = startX;
      const topY = camera.y + 4;
      const endY = camera.y + visibleHeight * (0.48 + bolt * 0.12);
      const points = [{ x, y: topY }];
      context.beginPath();
      context.moveTo(x, topY);
      for (let segment = 1; segment <= 8; segment++) {
        x += Math.sin(time * 1.7 + segment * 2.4 + bolt * 3.2) * visibleWidth * 0.017;
        const y = topY + (endY - topY) * segment / 8;
        points.push({ x, y });
        context.lineTo(x, y);
      }
      context.stroke();

      context.lineWidth = 1.2;
      for (let branch = 2; branch <= 6; branch += 2) {
        const origin = points[branch];
        const direction = branch % 4 === 0 ? 1 : -1;
        context.beginPath();
        context.moveTo(origin.x, origin.y);
        context.lineTo(origin.x + direction * visibleWidth * 0.035, origin.y + visibleHeight * 0.04);
        context.lineTo(origin.x + direction * visibleWidth * 0.052, origin.y + visibleHeight * 0.11);
        context.stroke();
      }
      context.lineWidth = 2;
    }
    context.restore();
  }

  function drawAmbientParticles(time) {
    for (const particle of ambientParticles) {
      const phase = time * particle.speed + particle.phase;
      const x = particle.x + Math.sin(phase * 0.63) * particle.drift;
      const y = particle.y + Math.cos(phase * 0.47) * particle.drift * 0.65;
      if (!isVisible(x, y, 12)) continue;
      const glow = 0.5 + Math.sin(phase * 1.8) * 0.5;
      if (glow < 0.12) continue;
      context.globalAlpha = 0.12 + glow * 0.5;
      context.fillStyle = particle.color;
      context.shadowColor = particle.color;
      context.shadowBlur = activeLevel.night ? 5 + glow * 8 : 0;
      context.fillRect(Math.round(x / 2) * 2, Math.round(y / 2) * 2, particle.size, particle.size);
      if (glow > 0.78) {
        context.globalAlpha = (glow - 0.7) * 0.65;
        context.fillRect(Math.round(x / 2) * 2 - 2, Math.round(y / 2) * 2, 2, 2);
      }
    }
    context.shadowBlur = 0;
    context.globalAlpha = 1;
  }

  function drawMushrooms(time) {
    const caps = activeLevel.palette.mushroomCaps;
    for (const cluster of mushroomClusters) {
      if (!isVisible(cluster.x, cluster.y, 38 * cluster.scale)) continue;
      const pulse = 0.72 + Math.sin(time * 2.2 + cluster.phase) * 0.2;
      const cap = caps[cluster.tint];
      context.save();
      context.translate(cluster.x, cluster.y);
      context.globalAlpha = pulse;
      context.shadowColor = cap;
      context.shadowBlur = 17;

      for (let mushroom = 0; mushroom < 3; mushroom++) {
        const offsetX = (mushroom - 1) * 13 * cluster.scale;
        const height = (8 + (mushroom === 1 ? 4 : 0)) * cluster.scale;
        const width = (7 + (mushroom === 1 ? 3 : 0)) * cluster.scale;
        context.fillStyle = "#b8c8d2";
        context.fillRect(offsetX - 1, -height + 2, 3 * cluster.scale, height);
        context.fillStyle = cap;
        context.fillRect(offsetX - width / 2, -height, width, 4 * cluster.scale);
        context.fillRect(offsetX - width / 2 + 2, -height - 2 * cluster.scale, width - 4, 2 * cluster.scale);
        context.fillStyle = "rgba(240, 248, 255, .8)";
        context.fillRect(offsetX - 1, -height - cluster.scale, 2 * cluster.scale, cluster.scale);
      }

      context.shadowBlur = 0;
      context.globalAlpha = pulse * 0.34;
      context.fillStyle = cap;
      context.fillRect(-18 * cluster.scale, 2, 36 * cluster.scale, 3 * cluster.scale);
      context.restore();
    }
  }

  function drawInteractiveBarrier(worldSwitch) {
    const barrier = worldSwitch.barrier;
    const halfLength = barrier.length / 2;
    context.save();
    context.translate(barrier.x, barrier.y);
    context.rotate(barrier.angle);

    if (worldSwitch.type === "bridge") {
      if (worldSwitch.activated) {
        context.fillStyle = "rgba(1, 7, 19, .75)";
        context.fillRect(-halfLength + 3, -barrier.width / 2 + 5, barrier.length, barrier.width);
        context.fillStyle = "#18253b";
        context.fillRect(-halfLength, -barrier.width / 2, barrier.length, barrier.width);
        context.fillStyle = "#39445a";
        context.fillRect(-halfLength, -barrier.width / 2 + 5, barrier.length, barrier.width - 10);
        for (let plank = -halfLength + 8; plank < halfLength; plank += 13) {
          context.fillStyle = plank % 2 === 0 ? "#596279" : "#46536b";
          context.fillRect(plank, -barrier.width / 2 + 7, 3, barrier.width - 14);
        }
        context.fillStyle = "#9ce5ef";
        context.fillRect(-halfLength + 3, -barrier.width / 2 + 3, barrier.length - 6, 2);
        context.fillRect(-halfLength + 3, barrier.width / 2 - 5, barrier.length - 6, 2);
      }
    } else if (worldSwitch.type === "gate") {
      context.fillStyle = "#19263a";
      context.fillRect(-halfLength - 4, -15, 8, 30);
      context.fillRect(halfLength - 4, -15, 8, 30);
      context.fillStyle = "#66748a";
      if (worldSwitch.activated) {
        context.save();
        context.translate(-halfLength, 0);
        context.rotate(-0.72);
        context.fillRect(0, -4, halfLength, 8);
        context.restore();
        context.save();
        context.translate(halfLength, 0);
        context.rotate(0.72);
        context.fillRect(-halfLength, -4, halfLength, 8);
        context.restore();
      } else {
        context.fillRect(-halfLength, -10, barrier.length, 7);
        context.fillRect(-halfLength, 3, barrier.length, 7);
        context.fillStyle = "#9ba9bd";
        for (let bar = -halfLength + 12; bar < halfLength; bar += 22) {
          context.fillRect(bar, -10, 4, 20);
        }
      }
    } else if (worldSwitch.activated) {
      context.fillStyle = "#243841";
      context.fillRect(-halfLength, -13, 25, 20);
      context.fillRect(halfLength - 25, -13, 25, 20);
      context.fillStyle = "#536957";
      context.fillRect(-halfLength + 3, -16, 20, 7);
      context.fillRect(halfLength - 23, -16, 20, 7);
    } else {
      context.fillStyle = "#152532";
      context.fillRect(-halfLength, -12, barrier.length, 24);
      context.fillStyle = "#385751";
      for (let thorn = -halfLength + 5; thorn < halfLength; thorn += 14) {
        context.fillRect(thorn, -16, 4, 32);
        context.fillRect(thorn + 4, -16, 8, 3);
      }
      context.fillStyle = "#708c78";
      context.fillRect(-halfLength + 5, -4, barrier.length - 10, 3);
    }

    context.restore();
  }

  function drawInteractiveFeatures(time) {
    for (const worldSwitch of worldSwitches) {
      if (!isVisible(worldSwitch.x, worldSwitch.y, 100)) continue;
      drawInteractiveBarrier(worldSwitch);

      const nearby = running && Math.hypot(player.x - worldSwitch.x, player.y - worldSwitch.y) < 60;
      const tint = worldSwitch.type === "bridge" ? "#a6e9ff"
        : worldSwitch.type === "gate" ? "#b39cff" : "#b7edaa";
      const pulse = 0.72 + Math.sin(time * 3 + worldSwitch.x) * 0.18;
      context.save();
      context.translate(worldSwitch.x, worldSwitch.y);
      context.fillStyle = "rgba(4, 11, 23, .86)";
      context.fillRect(-16, -11, 32, 22);
      context.fillStyle = worldSwitch.activated ? "#344858" : "#263449";
      context.fillRect(-13, -9, 26, 17);
      context.shadowColor = tint;
      context.shadowBlur = worldSwitch.activated ? 14 : 8;
      context.globalAlpha = worldSwitch.activated ? 1 : pulse;
      context.fillStyle = tint;
      context.fillRect(-5, -5, 10, 8);
      context.fillRect(7, -3, 3, 7);
      context.shadowBlur = 0;
      context.restore();

      context.save();
      context.textAlign = "center";
      context.font = "7px monospace";
      context.fillStyle = "#e0e8ed";
      context.fillText(worldSwitch.label, worldSwitch.x, worldSwitch.y - 20);
      context.fillStyle = worldSwitch.activated ? tint : nearby ? "#f2e9b5" : "#a8b8c8";
      context.fillText(
        worldSwitch.activated ? worldSwitch.activeLabel : nearby ? `E · ${worldSwitch.action}` : "DORMANT",
        worldSwitch.x,
        worldSwitch.y + 21,
      );
      context.restore();
    }
  }

  function drawSunlight(time) {
    const scale = Math.max(frameWidth / 620, frameHeight / 410);
    const visibleWidth = frameWidth / scale;
    const visibleHeight = frameHeight / scale;
    const x = camera.x + visibleWidth * 0.74 + Math.sin(time * 0.07) * 32;
    const y = camera.y + visibleHeight * 0.19;
    const radius = Math.max(220, visibleWidth * 0.55);
    const light = context.createRadialGradient(x, y, 0, x, y, radius);
    light.addColorStop(0, "rgba(249, 231, 153, .13)");
    light.addColorStop(0.55, "rgba(221, 231, 147, .055)");
    light.addColorStop(1, "rgba(221, 231, 147, 0)");
    context.save();
    context.globalCompositeOperation = "screen";
    context.fillStyle = light;
    context.fillRect(camera.x, camera.y, visibleWidth, visibleHeight);
    context.restore();
  }

  function drawWorldDetails(time) {
    for (const clump of grass) {
      if (isVisible(clump.x, clump.y, clump.height + 5) && !isNearRoute(clump.x, clump.y, 37)) {
        drawGrassClump(clump, time);
      }
    }
    for (const reed of reeds) {
      if (isVisible(reed.x, reed.y, reed.height + 8) && !isNearRoute(reed.x, reed.y, 42)) {
        drawReed(reed, time);
      }
    }
    for (const stone of stones) {
      if (isVisible(stone.x, stone.y, stone.size + 5) && !isNearRoute(stone.x, stone.y, 36)) {
        drawStone(stone, time);
      }
    }
    for (const ruin of ruins) {
      if (isVisible(ruin.x, ruin.y, 60)) drawRuin(ruin, time);
    }
    for (const tree of deadTrees) {
      if (isVisible(tree.x, tree.y, tree.size + 10)) drawDeadTree(tree, time);
    }
    for (const tree of trees) {
      if (isVisible(tree.x, tree.y, tree.size + 8) && !isNearRoute(tree.x, tree.y, 48)) {
        drawTree(tree, time);
      }
    }
    for (const log of logs) {
      if (isVisible(log.x, log.y, log.length * 0.5 + 8) && !isNearRoute(log.x, log.y, log.length * 0.5 + 44)) {
        drawLog(log, time);
      }
    }
  }

  function drawStartMarker() {
    const x = START.x - 47;
    const y = START.y;
    context.fillStyle = "rgba(36, 57, 34, .82)";
    context.fillRect(x - 9, y + 9, 20, 6);
    context.fillStyle = "#725b37";
    context.fillRect(x - 7, y - 5, 14, 14);
    context.fillStyle = "#b4a05f";
    context.fillRect(x - 9, y - 8, 18, 4);
    context.fillStyle = "#405c3c";
    context.fillRect(x - 4, y - 2, 8, 7);
    context.fillStyle = "#d1e08a";
    context.fillRect(x + 8, y - 22, 3, 25);
    context.fillRect(x + 11, y - 22, 12, 8);
    context.fillStyle = "#eef0b0";
    context.font = "9px monospace";
    context.textAlign = "center";
    context.fillText(activeLevel.startLabel, x + 7, y - 29);
  }

  function drawDangerRoute() {
    context.save();
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(DANGER_ROUTE_NODES[0].x, DANGER_ROUTE_NODES[0].y);
    for (let index = 1; index < DANGER_ROUTE_NODES.length; index++) {
      context.lineTo(DANGER_ROUTE_NODES[index].x, DANGER_ROUTE_NODES[index].y);
    }
    context.strokeStyle = "rgba(66, 48, 36, .72)";
    context.lineWidth = 15;
    context.stroke();
    context.strokeStyle = "#d6925f";
    context.lineWidth = 2;
    context.setLineDash([5, 7]);
    context.stroke();
    context.setLineDash([]);
    context.font = "7px monospace";
    const midpoint = DANGER_ROUTE_NODES[1];
    const routeLabel = `${activeLevel.dangerLabel} · +75% DRAIN`;
    const labelWidth = context.measureText(routeLabel).width + 8;
    context.fillStyle = "rgba(25, 32, 23, .86)";
    context.fillRect(midpoint.x - labelWidth / 2, midpoint.y - 30, labelWidth, 13);
    context.fillStyle = "#f0bd7d";
    context.textAlign = "center";
    context.fillText(routeLabel, midpoint.x, midpoint.y - 21);
    context.restore();
  }

  function drawRecoveryPoint(point, time) {
    const pulse = point.used ? 0.35 : 0.72 + Math.sin(time * 3 + point.phase) * 0.16;
    context.save();
    context.globalAlpha = pulse;
    context.translate(point.x, point.y);
    context.strokeStyle = point.used ? "#758274" : "#b4e5bd";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(0, 0, 13, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (point.used ? 1 : point.progress / RECOVERY_HOLD_TIME));
    context.stroke();
    context.fillStyle = point.used ? "#667366" : "#d1e8b3";
    context.fillRect(-6, -6, 12, 12);
    context.fillStyle = point.used ? "#455548" : "#467b67";
    context.fillRect(-2, -4, 4, 8);
    context.fillRect(-4, -2, 8, 4);
    context.fillStyle = "#f1f0cc";
    context.font = "7px monospace";
    context.textAlign = "center";
    context.fillText(point.used ? "USED" : "REST", 0, -18);
    context.restore();
  }

  function drawSupply(supply, time) {
    const bob = Math.sin(time * 3 + supply.phase) * 3;
    const y = supply.y + bob;
    context.save();
    context.shadowColor = "#d5f581";
    context.shadowBlur = 20;
    context.fillStyle = "rgba(204, 235, 119, .13)";
    context.beginPath();
    context.arc(supply.x, y, 18, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;
    context.fillStyle = "#d3ee84";
    context.fillRect(supply.x - 8, y - 6, 16, 13);
    context.fillStyle = "#778e50";
    context.fillRect(supply.x - 8, y - 1, 16, 3);
    context.fillStyle = "#ecf6bd";
    context.fillRect(supply.x - 2, y - 5, 4, 11);
    context.restore();
  }

  function drawFieldPickup(pickup, time) {
    const bob = Math.sin(time * 3.2 + pickup.phase) * 2.5;
    const pulse = 0.72 + Math.sin(time * 4 + pickup.phase) * 0.18;
    const x = Math.round(pickup.x / 2) * 2;
    const y = Math.round((pickup.y + bob) / 2) * 2;
    context.save();
    context.globalAlpha = pulse;
    context.shadowColor = pickup.type === "berry" ? "#ff8d78"
      : pickup.type === "medkit" ? "#f3f0d8"
        : pickup.type === "fieldkit" ? "#a9e3be" : "#f1cf75";
    context.shadowBlur = 12;
    context.fillStyle = "rgba(227, 239, 191, .18)";
    context.beginPath();
    context.arc(x, y, 13, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;

    if (pickup.type === "berry") {
      context.fillStyle = "#78a752";
      context.fillRect(x - 2, y - 9, 4, 4);
      context.fillRect(x - 6, y - 8, 4, 2);
      context.fillRect(x + 2, y - 8, 4, 2);
      context.fillStyle = "#bf4e54";
      context.fillRect(x - 7, y - 5, 6, 7);
      context.fillRect(x + 1, y - 5, 6, 7);
      context.fillRect(x - 4, y + 1, 8, 5);
      context.fillStyle = "#ffd1a0";
      context.fillRect(x - 5, y - 4, 2, 2);
      context.fillRect(x + 3, y - 4, 2, 2);
    } else if (pickup.type === "medkit") {
      context.fillStyle = "#dedfc9";
      context.fillRect(x - 8, y - 6, 16, 13);
      context.fillStyle = "#89947c";
      context.fillRect(x - 5, y - 8, 10, 3);
      context.fillStyle = "#c6524d";
      context.fillRect(x - 2, y - 4, 4, 9);
      context.fillRect(x - 5, y - 1, 10, 4);
    } else if (pickup.type === "ration") {
      context.fillStyle = "#876542";
      context.fillRect(x - 8, y - 6, 16, 13);
      context.fillStyle = "#c79b54";
      context.fillRect(x - 5, y - 8, 10, 3);
      context.fillRect(x - 6, y - 4, 12, 8);
      context.fillStyle = "#f0d991";
      context.fillRect(x - 2, y - 2, 4, 4);
    } else {
      context.fillStyle = "#477a5b";
      context.fillRect(x - 8, y - 7, 16, 14);
      context.fillStyle = "#c8d8a1";
      context.fillRect(x - 6, y - 5, 12, 10);
      context.fillStyle = "#4d9b70";
      context.fillRect(x - 2, y - 4, 4, 8);
      context.fillRect(x - 4, y - 2, 8, 4);
    }

    const sparkleX = Math.round(Math.cos(time * 2 + pickup.phase) * 11);
    const sparkleY = Math.round(Math.sin(time * 2.5 + pickup.phase) * 9);
    context.fillStyle = "#f2f4c5";
    context.fillRect(x + sparkleX, y + sparkleY, 2, 2);
    context.restore();
  }

  function drawRecoveryPoints(time) {
    for (const point of recoveryPoints) {
      if (isVisible(point.x, point.y, 24)) drawRecoveryPoint(point, time);
    }
  }

  function drawPickupEffects() {
    for (const effect of pickupEffects) {
      const progress = effect.age / 1.15;
      context.save();
      context.globalAlpha = 1 - progress;
      context.textAlign = "center";
      context.font = "bold 8px monospace";
      context.fillStyle = "#19251b";
      context.fillText(effect.title, effect.x + 1, effect.y - 20 - progress * 24 + 1);
      context.fillStyle = effect.color;
      context.fillText(effect.title, effect.x, effect.y - 21 - progress * 24);
      context.restore();
    }
  }

  function drawBurstParticles() {
    for (const particle of burstParticles) {
      if (!isVisible(particle.x, particle.y, 8)) continue;
      context.globalAlpha = 1 - particle.age / particle.lifetime;
      context.fillStyle = particle.color;
      context.fillRect(
        Math.round(particle.x / 2) * 2,
        Math.round(particle.y / 2) * 2,
        particle.size,
        particle.size,
      );
    }
    context.globalAlpha = 1;
  }

  function drawBeacon(time) {
    const beaconColors = activeLevel.palette.beaconColors || ["#d4f58d", "#a8cf86", "#f3f0b4"];
    context.save();
    context.translate(GOAL.x, GOAL.y);
    const pulse = 0.65 + Math.sin(time * 3) * .17;
    context.strokeStyle = activeLevel.night
      ? `rgba(133, 216, 255, ${pulse * .72})`
      : `rgba(174, 231, 153, ${pulse * .62})`;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(0, 0, 21 + Math.sin(time * 3) * 4, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = collected === TOTAL_SUPPLIES ? beaconColors[0] : beaconColors[1];
    context.beginPath();
    context.arc(0, 0, 8, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = beaconColors[2];
    context.font = "10px monospace";
    context.textAlign = "center";
    context.fillText(activeLevel.exitLabel, 0, -27);
    context.fillStyle = "#e3e7c1";
    context.font = "7px monospace";
    context.fillText(collected === TOTAL_SUPPLIES ? "OPEN" : `${TOTAL_SUPPLIES} ${activeLevel.supplyShortLabel}`, 0, -15);
    context.restore();
  }

  function drawEnemy(enemy, time) {
    const enemyShades = activeLevel.palette.enemyShades || ["#a96353", "#79493d", "#f3d9a1"];
    const wobble = Math.round(Math.sin(time * 5 + enemy.phase) * 2);
    const x = Math.round(enemy.x / 2) * 2;
    const y = Math.round((enemy.y + wobble) / 2) * 2;
    context.save();
    context.fillStyle = "rgba(8, 18, 15, .4)";
    context.fillRect(x - 15, y + 6, 32, 8);
    context.fillRect(x - 21, y + 9, 8, 3);
    context.fillStyle = enemyShades[0];
    context.fillRect(x - 13, y - 6, 26, 13);
    context.fillRect(x - 8, y - 10, 16, 5);
    context.fillRect(x - 18, y - 2, 6, 6);
    context.fillRect(x + 12, y - 2, 6, 6);
    context.fillStyle = enemyShades[1];
    context.fillRect(x - 8, y + 7, 5, 4);
    context.fillRect(x + 5, y + 7, 5, 4);
    context.fillStyle = enemyShades[2];
    context.fillRect(x - 7, y - 3, 3, 3);
    context.fillRect(x + 4, y - 3, 3, 3);
    context.restore();
  }

  function drawPlayer(time) {
    const hurt = damageCooldown > .65 && Math.floor(time * 17) % 2 === 0;
    if (hurt) return;
    const x = Math.round(player.x / 2) * 2;
    const y = Math.round(player.y / 2) * 2;
    const gait = player.walking ? Math.sin(player.walkPhase) : 0;
    const stride = Math.round(gait * 2) * 2;
    const bob = player.walking ? Math.round(Math.abs(Math.sin(player.walkPhase * 2))) : 0;
    const facingAngle = { down: 0, right: Math.PI / 2, up: Math.PI, left: -Math.PI / 2 }[player.facing];
    context.save();
    context.translate(x, y - bob);
    context.rotate(facingAngle);
    context.fillStyle = "rgba(8, 18, 15, .38)";
    context.fillRect(-12, 9, 24, 6);
    context.fillRect(-16, 11, 6, 3);
    context.fillStyle = "#303a2b";
    context.fillRect(-8 + stride, 6, 6, 7);
    context.fillRect(3 - stride, 6, 6, 7);
    context.fillStyle = "#79573a";
    context.fillRect(-10 - stride, -4, 4, 13);
    context.fillStyle = "#536747";
    context.fillRect(-7, -5, 14, 14);
    context.fillRect(-11, -2 - stride, 4, 9);
    context.fillRect(7, -2 + stride, 4, 9);
    context.fillStyle = "#bdc6aa";
    context.fillRect(-4, -11, 8, 8);
    context.fillStyle = "#d29a64";
    context.fillRect(-7, -14, 14, 4);
    context.fillRect(-5, -17, 10, 3);
    context.fillStyle = "#ece0b7";
    context.fillRect(1, -8, 3, 2);
    context.fillStyle = "#33412f";
    context.fillRect(4, -1, 2, 6);
    context.fillStyle = "#81915a";
    context.fillRect(-5, 1, 3, 2);
    context.restore();
  }

  function render(time = 0) {
    if (!frameWidth || !frameHeight) return;
    const scale = Math.max(frameWidth / 620, frameHeight / 410);
    const visibleWidth = frameWidth / scale;
    const visibleHeight = frameHeight / scale;
    camera.x = Math.max(0, Math.min(WORLD.width - visibleWidth, player.x - visibleWidth / 2));
    camera.y = Math.max(0, Math.min(WORLD.height - visibleHeight, player.y - visibleHeight / 2));

    context.clearRect(0, 0, frameWidth, frameHeight);
    context.save();
    context.scale(scale, scale);
    context.translate(-camera.x, -camera.y);
    drawBackground(time / 1000);
    if (activeLevel.night) drawNightShadows();
    else drawSunlight(time / 1000);
    drawWorldDetails(time / 1000);
    drawWaterHazards(time / 1000);
    if (activeLevel.night) drawNightAtmosphere(time / 1000);
    drawMysticLightning(time / 1000);
    drawFog(time / 1000);
    drawAmbientParticles(time / 1000);
    if (activeLevel.night) drawMushrooms(time / 1000);
    drawInteractiveFeatures(time / 1000);
    drawDangerRoute();
    drawRecoveryPoints(time / 1000);
    if (isVisible(START.x, START.y, 52)) drawStartMarker();
    drawBeacon(time / 1000);
    for (const supply of supplies) {
      if (!supply.found) drawSupply(supply, time / 1000);
    }
    for (const pickup of collectibles) {
      if (!pickup.found && isVisible(pickup.x, pickup.y, 22)) drawFieldPickup(pickup, time / 1000);
    }
    for (const enemy of enemies) drawEnemy(enemy, time / 1000);
    drawPlayer(time / 1000);
    drawBurstParticles();
    drawPickupEffects();
    context.restore();
  }

  function tick(timestamp) {
    if (!running) return;
    const delta = lastFrame === 0 ? 0 : Math.min((timestamp - lastFrame) / 1000, .05);
    lastFrame = timestamp;
    update(delta);
    render(timestamp);
    if (running) requestAnimationFrame(tick);
  }

  function setDirection(event, pressed) {
    const direction = event.currentTarget.dataset.direction;
    if (pressed) heldDirections.add(direction);
    else heldDirections.delete(direction);
    event.preventDefault();
  }

  function setTouchSprint(event, pressed) {
    touchSprinting = pressed;
    sprintButton.setAttribute("aria-pressed", String(pressed));
    event.preventDefault();
  }

  document.addEventListener("keydown", (event) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();
    if (!mainMenu.hidden) return;
    if (event.key.toLowerCase() === "e" && running && !event.repeat) {
      interactionPressed = true;
      event.preventDefault();
    }
    if (event.key === " " && !running && !finished) begin();
    keys.add(event.key);
  });
  document.addEventListener("keyup", (event) => keys.delete(event.key));
  window.addEventListener("blur", () => {
    keys.clear();
    heldDirections.clear();
    touchSprinting = false;
    interactionPressed = false;
    sprintButton.setAttribute("aria-pressed", "false");
  });
  window.addEventListener("resize", resizeCanvas);
  menuStartButton.addEventListener("click", () => {
    mainMenu.hidden = true;
    gameShell.inert = false;
    begin();
    canvas.focus();
  });
  instructionsButton.addEventListener("click", () => instructionsDialog.showModal());
  soundButton.addEventListener("click", () => setSoundEnabled(!soundEnabled));
  exitButton.addEventListener("click", () => exitDialog.showModal());
  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(`#${button.dataset.closeDialog}`).close();
    });
  });
  [instructionsDialog, exitDialog].forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
  startButton.addEventListener("click", () => {
    if (finished) {
      restartExpedition();
      begin();
      return;
    }
    begin();
  });
  restartButton.addEventListener("click", restartExpedition);
  victoryContinueButton.addEventListener("click", () => {
    if (activeLevelIndex + 1 < LEVELS.length) advanceToNextLevel();
    else restartExpedition();
  });
  interactButton.addEventListener("click", () => {
    if (running) interactionPressed = true;
  });

  document.querySelectorAll("[data-direction]").forEach((button) => {
    button.addEventListener("pointerdown", (event) => {
      button.setPointerCapture(event.pointerId);
      setDirection(event, true);
    });
    button.addEventListener("pointerup", (event) => setDirection(event, false));
    button.addEventListener("pointercancel", (event) => setDirection(event, false));
    button.addEventListener("lostpointercapture", (event) => setDirection(event, false));
  });

  sprintButton.addEventListener("pointerdown", (event) => {
    sprintButton.setPointerCapture(event.pointerId);
    setTouchSprint(event, true);
  });
  sprintButton.addEventListener("pointerup", (event) => setTouchSprint(event, false));
  sprintButton.addEventListener("pointercancel", (event) => setTouchSprint(event, false));
  sprintButton.addEventListener("lostpointercapture", (event) => setTouchSprint(event, false));

  loadLevel(0, false);
  showMessage("Find your way out.", activeLevel.briefing, "Enter Level 1", true);
  resizeCanvas();
})();
