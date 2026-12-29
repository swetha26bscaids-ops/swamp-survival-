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
  const energyValue = document.querySelector("#energy-value");
  const healthMeter = document.querySelector("#health-meter");
  const energyMeter = document.querySelector("#energy-meter");
  const supplyCount = document.querySelector("#supply-count");
  const elapsedTime = document.querySelector("#elapsed-time");
  const coordinates = document.querySelector("#coordinates");

  const WORLD = { width: 1800, height: 1200 };
  const GOAL = { x: 1630, y: 1015 };
  const TOTAL_SUPPLIES = 5;
  const keys = new Set();
  const heldDirections = new Set();
  const player = { x: 145, y: 150, radius: 13, speed: 184, health: 100, energy: 100 };
  const camera = { x: 0, y: 0 };
  const supplies = [];
  const enemies = [];
  const pools = [];
  const trees = [];
  let running = false;
  let finished = false;
  let collected = 0;
  let elapsed = 0;
  let lastFrame = 0;
  let damageCooldown = 0;
  let frameWidth = 0;
  let frameHeight = 0;
  let soundEnabled = true;
  let audioContext = null;
  let audioMaster = null;

  let seed = 907;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  function createWorld() {
    const points = [
      [420, 230], [750, 355], [1065, 220], [1300, 550], [755, 770],
      [1135, 925], [360, 875], [1465, 300], [930, 555], [155, 560],
    ];
    for (let index = 0; index < TOTAL_SUPPLIES; index++) {
      const [x, y] = points[index];
      supplies.push({ x, y, found: false, phase: random() * Math.PI * 2 });
    }

    for (let index = 0; index < 8; index++) {
      enemies.push({
        x: 390 + random() * 1160,
        y: 170 + random() * 830,
        angle: random() * Math.PI * 2,
        speed: 39 + random() * 17,
        radius: 14,
        phase: random() * 5,
      });
    }

    for (let index = 0; index < 28; index++) {
      pools.push({
        x: 100 + random() * 1600,
        y: 80 + random() * 1040,
        rx: 30 + random() * 96,
        ry: 16 + random() * 40,
        rotation: random() * Math.PI,
      });
    }

    for (let index = 0; index < 230; index++) {
      trees.push({
        x: 25 + random() * 1750,
        y: 20 + random() * 1160,
        size: 7 + random() * 13,
        tint: Math.floor(random() * 4),
      });
    }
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

  function restart() {
    running = false;
    keys.clear();
    heldDirections.clear();
    player.x = 145;
    player.y = 150;
    player.health = 100;
    player.energy = 100;
    collected = 0;
    elapsed = 0;
    damageCooldown = 0;
    finished = false;
    supplies.forEach((supply) => { supply.found = false; });
    enemies.forEach((enemy, index) => {
      enemy.x = 390 + (index * 167) % 1160;
      enemy.y = 170 + (index * 113) % 830;
    });
    updateHud();
    showMessage("Find your way out.", "Collect all 5 supply caches and reach the beacon. Watch your energy — the swamp takes its toll.", "Enter the marsh", true);
    render();
  }

  function showMessage(title, copy, buttonLabel, showButton) {
    messageTitle.textContent = title;
    messageCopy.textContent = copy;
    startButton.innerHTML = `${buttonLabel} <span aria-hidden="true">→</span>`;
    startButton.hidden = !showButton;
    message.classList.remove("is-hidden");
  }

  function begin() {
    if (finished) restart();
    running = true;
    lastFrame = 0;
    if (soundEnabled) setSoundEnabled(true);
    message.classList.add("is-hidden");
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

  function playTone(frequency, duration, volume) {
    if (!soundEnabled || !audioContext) return;
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, frequency * 0.72), now + duration);
    envelope.gain.setValueAtTime(volume, now);
    envelope.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(envelope);
    envelope.connect(audioMaster);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  function updateHud() {
    const health = Math.max(0, Math.round(player.health));
    const energy = Math.max(0, Math.round(player.energy));
    healthValue.textContent = `${health}%`;
    energyValue.textContent = `${energy}%`;
    healthMeter.style.width = `${health}%`;
    energyMeter.style.width = `${energy}%`;
    healthMeter.style.backgroundColor = health < 30 ? "#e98268" : "#c4ee76";
    energyMeter.style.backgroundColor = energy < 25 ? "#e9ab65" : "#80b4a0";
    supplyCount.textContent = String(collected);
    const minute = Math.floor(elapsed / 60).toString().padStart(2, "0");
    const second = Math.floor(elapsed % 60).toString().padStart(2, "0");
    elapsedTime.textContent = `${minute}:${second}`;
    if (collected === TOTAL_SUPPLIES) {
      coordinates.textContent = "BEACON UNLOCKED";
    } else {
      const column = String.fromCharCode(65 + Math.min(7, Math.floor(player.x / (WORLD.width / 8))));
      const row = Math.min(8, Math.floor(player.y / (WORLD.height / 8)) + 1);
      coordinates.textContent = `SECTOR ${column}${row}`;
    }
  }

  function movePlayer(delta) {
    let horizontal = Number(keys.has("ArrowRight") || keys.has("d") || keys.has("D") || heldDirections.has("right"))
      - Number(keys.has("ArrowLeft") || keys.has("a") || keys.has("A") || heldDirections.has("left"));
    let vertical = Number(keys.has("ArrowDown") || keys.has("s") || keys.has("S") || heldDirections.has("down"))
      - Number(keys.has("ArrowUp") || keys.has("w") || keys.has("W") || heldDirections.has("up"));

    if (horizontal === 0 && vertical === 0) return;
    const magnitude = Math.hypot(horizontal, vertical);
    horizontal /= magnitude;
    vertical /= magnitude;
    const exertion = player.energy > 0 ? 1 : 0.7;
    player.x = Math.max(player.radius, Math.min(WORLD.width - player.radius, player.x + horizontal * player.speed * exertion * delta));
    player.y = Math.max(player.radius, Math.min(WORLD.height - player.radius, player.y + vertical * player.speed * exertion * delta));
    player.energy = Math.max(0, player.energy - delta * 0.72);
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

      if (distance < player.radius + enemy.radius && damageCooldown <= 0) {
        player.health = Math.max(0, player.health - 17);
        damageCooldown = 1.05;
        playTone(115, 0.3, 0.2);
      }
    }
  }

  function collectSupplies() {
    for (const supply of supplies) {
      if (supply.found || Math.hypot(player.x - supply.x, player.y - supply.y) > 27) continue;
      supply.found = true;
      collected++;
      player.energy = Math.min(100, player.energy + 16);
      playTone(620, 0.24, 0.16);
      if (collected === TOTAL_SUPPLIES) {
        playTone(850, 0.42, 0.13);
        coordinates.textContent = "BEACON UNLOCKED";
      }
    }
  }

  function update(delta) {
    elapsed += delta;
    damageCooldown = Math.max(0, damageCooldown - delta);
    const moving = heldDirections.size > 0 || [...keys].some((key) =>
      ["ArrowRight", "d", "D", "ArrowLeft", "a", "A", "ArrowDown", "s", "S", "ArrowUp", "w", "W"].includes(key));
    if (moving) {
      movePlayer(delta);
    } else {
      player.energy = Math.min(100, player.energy + delta * 0.32);
    }
    updateEnemies(delta);
    collectSupplies();

    if (player.health <= 0) {
      running = false;
      finished = true;
      playTone(82, 0.65, 0.17);
      showMessage("The marsh takes you.", `You recovered ${collected} of ${TOTAL_SUPPLIES} caches in ${elapsedTime.textContent}. Take a breath and try again.`, "Try again", true);
    } else if (collected === TOTAL_SUPPLIES && Math.hypot(player.x - GOAL.x, player.y - GOAL.y) < 40) {
      running = false;
      finished = true;
      playTone(740, 0.55, 0.16);
      showMessage("You made it out.", `All caches recovered. Rescue reached in ${elapsedTime.textContent}. Not bad for a day in the marsh.`, "Play again", true);
    }
    updateHud();
  }

  function drawBackground() {
    context.fillStyle = "#304833";
    context.fillRect(0, 0, WORLD.width, WORLD.height);

    for (let y = 0; y < WORLD.height; y += 48) {
      for (let x = 0; x < WORLD.width; x += 48) {
        const variation = ((x * 3 + y * 7) % 5);
        context.fillStyle = variation === 0 ? "rgba(132, 157, 89, .055)" : "rgba(17, 40, 27, .075)";
        context.fillRect(x + 2, y + 2, 44, 44);
      }
    }

    for (const pool of pools) {
      context.save();
      context.translate(pool.x, pool.y);
      context.rotate(pool.rotation);
      context.fillStyle = "rgba(20, 51, 49, .78)";
      context.beginPath();
      context.ellipse(0, 0, pool.rx, pool.ry, 0, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = "rgba(127, 164, 120, .12)";
      context.lineWidth = 2;
      context.beginPath();
      context.ellipse(0, 0, pool.rx * .72, pool.ry * .68, 0, 0, Math.PI * 1.6);
      context.stroke();
      context.restore();
    }

    context.strokeStyle = "rgba(196, 238, 118, .11)";
    context.lineWidth = 2;
    context.setLineDash([5, 12]);
    context.beginPath();
    context.moveTo(145, 150);
    context.bezierCurveTo(450, 350, 970, 265, GOAL.x, GOAL.y);
    context.stroke();
    context.setLineDash([]);

    for (const tree of trees) drawTree(tree);
  }

  function drawTree(tree) {
    const shades = ["#253c2c", "#2a422f", "#334b32", "#293e2d"];
    context.fillStyle = "rgba(10, 24, 16, .28)";
    context.beginPath();
    context.ellipse(tree.x + 3, tree.y + 5, tree.size * 1.2, tree.size * .9, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = shades[tree.tint];
    context.beginPath();
    context.arc(tree.x, tree.y, tree.size, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "rgba(148, 166, 100, .15)";
    context.beginPath();
    context.arc(tree.x - tree.size * .25, tree.y - tree.size * .3, tree.size * .43, 0, Math.PI * 2);
    context.fill();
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

  function drawBeacon(time) {
    context.save();
    context.translate(GOAL.x, GOAL.y);
    const pulse = 0.65 + Math.sin(time * 3) * .17;
    context.strokeStyle = `rgba(130, 224, 193, ${pulse * .54})`;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(0, 0, 21 + Math.sin(time * 3) * 4, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = collected === TOTAL_SUPPLIES ? "#a2f1d8" : "#78b29d";
    context.beginPath();
    context.arc(0, 0, 7, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#d7f4e3";
    context.font = "10px monospace";
    context.textAlign = "center";
    context.fillText(collected === TOTAL_SUPPLIES ? "RESCUE" : "BEACON", 0, -26);
    context.restore();
  }

  function drawEnemy(enemy, time) {
    const wobble = Math.sin(time * 5 + enemy.phase) * 2;
    context.save();
    context.translate(enemy.x, enemy.y + wobble);
    context.fillStyle = "rgba(8, 18, 15, .4)";
    context.beginPath();
    context.ellipse(2, 5, 15, 10, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#a96353";
    context.beginPath();
    context.ellipse(0, 0, enemy.radius, enemy.radius * .72, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#f3d9a1";
    context.fillRect(-6, -3, 3, 3);
    context.fillRect(3, -3, 3, 3);
    context.restore();
  }

  function drawPlayer(time) {
    const hurt = damageCooldown > .65 && Math.floor(time * 17) % 2 === 0;
    if (hurt) return;
    context.save();
    context.translate(player.x, player.y);
    context.fillStyle = "rgba(8, 18, 15, .38)";
    context.beginPath();
    context.ellipse(2, 7, 13, 8, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#d4d8c6";
    context.beginPath();
    context.arc(0, 1, player.radius, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#dd9e66";
    context.beginPath();
    context.arc(0, -4, 5, Math.PI, 0);
    context.fill();
    context.fillStyle = "#313c31";
    context.fillRect(-7, 5, 14, 7);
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
    drawBackground();
    drawBeacon(time / 1000);
    for (const supply of supplies) {
      if (!supply.found) drawSupply(supply, time / 1000);
    }
    for (const enemy of enemies) drawEnemy(enemy, time / 1000);
    drawPlayer(time / 1000);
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

  document.addEventListener("keydown", (event) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();
    if (!mainMenu.hidden) return;
    if (event.key === " " && !running && !finished) begin();
    keys.add(event.key);
  });
  document.addEventListener("keyup", (event) => keys.delete(event.key));
  window.addEventListener("blur", () => { keys.clear(); heldDirections.clear(); });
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
  startButton.addEventListener("click", begin);
  restartButton.addEventListener("click", restart);

  document.querySelectorAll("[data-direction]").forEach((button) => {
    button.addEventListener("pointerdown", (event) => {
      button.setPointerCapture(event.pointerId);
      setDirection(event, true);
    });
    button.addEventListener("pointerup", (event) => setDirection(event, false));
    button.addEventListener("pointercancel", (event) => setDirection(event, false));
    button.addEventListener("lostpointercapture", (event) => setDirection(event, false));
  });

  createWorld();
  resizeCanvas();
})();
