# Swamp Survival

A small, responsive top-down survival game built with HTML, CSS, vanilla JavaScript, and the HTML5 Canvas API. Explore a sunny forgotten swamp with a clear grassy route from the marked start to the exit, shallow water, animated reeds, drifting fog, and a layered pixel-art forest. No build step or dependencies are required.

## Run it

Open `index.html` in a modern browser, or serve this folder with any static file server.

## Main menu

- **Enter the Marsh** starts the game.
- **Field Guide** opens the controls and survival tips.
- **Sound** toggles the generated ambient drone and gameplay sound effects.
- **Exit** explains how to leave; browsers do not let a page close its own tab.

## Play

- Press **Enter the marsh** to begin.
- Move with **WASD** or the **arrow keys**. On a touch screen, use the on-screen direction buttons.
- Hold **Shift** (or the touch sprint button) to sprint. Sprinting drains stamina quickly; walking drains it slowly.
- Stop moving to rest. After a short breath-catching delay, stamina recovers; reaching zero causes exhaustion and slows you until you recover.
- Balance: walking drains 2.4 stamina/sec, sprinting 18/sec, and resting restores 22/sec after a 0.85-second delay. Exhaustion clears at 20 stamina; supply caches restore 20.
- Collect the 15 animated field items along the trail: berries restore up to 22 stamina (+100 points), first-aid kits restore up to 22 condition (+150), and rations restore up to 14 stamina and 8 condition (+125). Caches award 250 points; escaping awards 500.
- Watch the field score and bonus-find counter in the mission panel. Pickups play distinct generated tones when sound is enabled.
- Movement accelerates and eases to a stop; trees, stones, and the edge of the map are solid.
- Fallen logs and rocks use solid hitboxes; deep pools are impassable, while shallow water can be crossed.
- Mud patches slow movement and increase stamina drain, so stay on the grassy trail when you can.
- Follow the grassy trail and find all five glowing supply caches to open the exit.
- Avoid the bog stalkers and reach the marked exit before your condition runs out.
- Press **Restart** at any time to start over.

## Files

- `index.html` — accessible game layout and HUD
- `styles.css` — responsive visual design and touch controls
- `game.js` — Canvas rendering, smooth explorer movement and collisions, world simulation, and survival rules
