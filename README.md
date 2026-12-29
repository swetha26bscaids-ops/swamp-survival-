# Swamp Survival

A small, responsive three-level top-down survival game built with HTML, CSS, vanilla JavaScript, and the HTML5 Canvas API. Explore the sunny Forgotten Swamp, cross the moonlit Midnight Marsh, then escape the poisonous Toxic Sanctuary. No build step or dependencies are required.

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
- Stop moving to rest. After a short breath-catching delay, stamina recovers; in Level 1, reaching zero causes exhaustion and slows you until you recover. In Level 2, the run ends if your reserve reaches zero.
- Balance: walking drains 2.4 stamina/sec, sprinting 18/sec, and resting restores 22/sec after a 0.85-second delay. Exhaustion clears at 20 stamina; supply caches restore 20.
- Collect animated field items along the trail (16 in Level 1, 12 in Level 2): berries restore up to 22 stamina (+100 points), first-aid kits restore up to 22 condition (+150), and rations restore up to 14 stamina and 8 condition (+125). The Gator Cut's field kit restores up to 25 stamina and 15 condition (+400); caches award 250 points and extraction awards 500.
- Watch the field score and bonus-find counter in the mission panel. Pickups play distinct generated tones when sound is enabled.
- Rippling pools, wind-swayed grass, drifting fireflies, and short pickup and impact particle bursts bring the first swamp to life.
- Level 2 changes to a midnight palette with moonlight, long shadows, blue fog and water, and pulsing bioluminescent mushrooms.
- Level 3, The Toxic Sanctuary, surrounds ancient ruins and dead trees with poisonous green water and drifting toxic fog. A moving sickly moon, glowing spores, and intermittent mystical lightning shape the final escape; Levels 2 and 3 play atmospheric synthesized tones when sound is enabled.
- In the Midnight Marsh, recover all five signal cells, activate all three relays, avoid a third hazard strike, and reach the tower before stamina reaches zero. The third collision with a bog stalker, drifting log, or aquatic creature—or a depleted stamina reserve—ends the run.
- Level 2 stamina is capped at 80, with only two one-use rest markers and 12 bonus field items. Each relay costs 18 stamina and will not activate if you cannot pay; use caches, field items, and rest stops to plan when to raise the bridge, open the gate, and clear the blocked path.
- Level 2's marked water currents push the explorer and drain 7–9 stamina/sec. Drifting logs are solid obstacles and cost 8 stamina on contact; aquatic creatures cost 16 stamina and 6 condition.
- The green trail is the safer route. The marked Gator Cut offers the field kit but slows you by 10% and drains 75% more stamina. Level 1 has three one-use rest markers; Level 2 has two. Each restores up to 38 stamina and 12 condition (+100 points) after you stand still nearby for 1.5 seconds.
- Collect all five objective items in each level to unlock its destination. Plan your route and save enough stamina and condition to reach it.
- The campaign has three distinct levels: The Forgotten Swamp, The Midnight Marsh, and The Toxic Sanctuary. Each has its own objective, map route, palette, supplies, and exit.
- Completing either of the first two levels opens a victory score summary. Continue immediately or let the game automatically load and start the next level after seven seconds; condition and stamina carry forward.
- The level briefings fade in before play resumes; reduced-motion settings disable the added screen-transition animations.
- The Toxic Sanctuary exit marks the final extraction. Completing it shows the campaign score and lets you restart the expedition.
- Movement accelerates and eases to a stop; trees, stones, and the edge of the map are solid.
- Fallen logs and rocks use solid hitboxes; deep pools are impassable, while shallow water can be crossed.
- Mud patches slow movement and increase stamina drain, so stay on the grassy trail when you can.
- Follow the safe grassy trail, or detour through the marked Gator Cut, and find all five glowing supply caches to unlock extraction.
- Avoid the bog stalkers and reach the extraction beacon before your condition runs out.
- Press **Restart** at any time to start over.

## Files

- `index.html` — accessible game layout and HUD
- `styles.css` — responsive visual design and touch controls
- `game.js` — Canvas rendering, smooth explorer movement and collisions, world simulation, and survival rules
