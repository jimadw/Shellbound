/* Curated Tactics, Synergies, and Hallownest Percentage Map Coordinates (window.APP_DATA) */
(function (global) {
  'use strict';

  var OTHER_WORLDS = [
    {
      id: 'elden-ring',
      title: 'Gracebound — Elden Ring',
      subtitle: 'Lands Between Guide, Advisor & Build Rater',
      url: 'https://jimadw.github.io/Gracebound/',
      live: true,
      badge: 'Live',
    },
    {
      id: 'blasphemous',
      title: 'Blasphemous 1 & 2 Companion',
      subtitle: 'Cvstodia Penitence & Rosary Archive',
      url: null,
      live: false,
      badge: 'Coming Soon',
    },
    {
      id: 'dark-souls',
      title: 'Dark Souls Trilogy Companion',
      subtitle: 'Lordran, Drangleic & Lothric Compendium',
      url: null,
      live: false,
      badge: 'Coming Soon',
    },
  ];

  var STAGES = {
    early: {
      id: 'early',
      label: 'Early Game',
      notchBudget: 4,
      gearSummary: '4 Notches · Old/Sharpened Nail · Vengeful Spirit · Mothwing Cloak',
    },
    mid: {
      id: 'mid',
      label: 'Mid Game',
      notchBudget: 8,
      gearSummary: '8 Notches · Channelled/Coiled Nail · Monarch Wings · Desolate Dive',
    },
    late: {
      id: 'late',
      label: 'Late Game / Godhome',
      notchBudget: 11,
      gearSummary: '11 Notches · Pure Nail · Shade Cloak · Dark Spells · Unbreakable Charms',
    },
  };

  var BOSS_GUIDES = {
    'false-knight': {
      difficulty: 'Low',
      tempo: 'Slow, heavily telegraphed mace swings and shockwave leaps. Wait for his jump-forward slam, walk underneath him, and punish his back.',
      healingWindows: 'Safe to heal 1–2 Masks whenever his armored shell cracks open and the maggot head pops out—hit him after healing to advance the phase.',
      nailVsSpell: '75% Nail / 25% Spell. Only the exposed maggot head takes true HP damage; save Soul to fire Vengeful Spirit into the maggot or clear falling barrels.',
      keyAttacks: [
        { name: 'Leap Slam', counter: 'Dash or walk under him as he rises; strike his back immediately on landing.' },
        { name: 'Shockwave Swing', counter: 'Jump over the ground wave when he winds up his mace backward.' },
        { name: 'Rage Tantrum', counter: 'Step back to the wall and bat or dodge falling ceiling barrels.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'longnail'],
        mid: ['unbreakable-strength', 'shaman-stone', 'longnail'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'longnail'],
      },
      stageNotes: {
        early: 'Soul Catcher keeps Focus topped up while Longnail lets you poke safely between shockwaves.',
        mid: 'Strength shreds his maggot phases rapidly—one stagger can nearly finish a phase.',
        late: 'Quick Slash + Strength ends each stagger in under two seconds.',
      },
    },
    'failed-champion': {
      difficulty: 'High',
      tempo: 'Blistering speed and 2-Mask hits. Every slam spawns shockwaves and falling barrels simultaneously—never corner yourself.',
      healingWindows: 'Stagger phase only! Dream Nail him once for +33 Soul, pogo his armor to reset the stagger timer indefinitely, and heal to full before hitting the maggot.',
      nailVsSpell: '60% Nail / 40% Spell. Use Shade Soul or Descending Dark right as the maggot pops out for massive burst while keeping distance.',
      keyAttacks: [
        { name: '2-Mask Leap Smash', counter: 'Wait for the upward jump tell, dash straight underneath him, and slash his back twice.' },
        { name: 'Rapid Shockwaves', counter: 'Stay airborne with Monarch Wings or Shade Cloak through the wave.' },
        { name: 'Center Tantrum', counter: 'Use Shade Soul from afar to knock falling barrels clear while dealing splash.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'grubsong', 'steady-body'],
        mid: ['unbreakable-strength', 'quick-focus', 'grubsong', 'steady-body'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'dream-wielder', 'grubsong'],
      },
      stageNotes: {
        early: 'Avoid fighting this Dream Boss early without Monarch Wings and Upgraded Nail.',
        mid: 'Quick Focus + Grubsong keeps you alive if caught by a 2-Mask shockwave.',
        late: 'Dream Wielder gives +66 Soul per armor Dream Nail during stagger, letting you heal to full and blast him with Shade Soul.',
      },
    },
    'hornet-protector': {
      difficulty: 'Low',
      tempo: 'Crisp, rhythmic duel. Let Hornet commit to a lunge or aerial dive first, then step in for 2–3 clean hits.',
      healingWindows: 'Heal 1–2 Masks during her stagger kneel, or across the arena during her circular Gossamer Storm.',
      nailVsSpell: '70% Nail / 30% Spell. Vengeful Spirit hits her reliably from across the room whenever she stands for a Needle Throw.',
      keyAttacks: [
        { name: 'Needle Throw', counter: 'Jump over the outgoing needle, land beside her for 1 hit, then hop the returning needle.' },
        { name: 'Aerial Lunge', counter: 'Sidestep or walk under her diagonal dive and strike as she touches down.' },
        { name: 'Gossamer Storm', counter: 'Step cleanly outside the thread sphere and fire a Vengeful Spirit or heal.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'longnail'],
        mid: ['unbreakable-strength', 'mark-of-pride', 'soul-catcher'],
        late: ['unbreakable-strength', 'quick-slash', 'mark-of-pride', 'spell-twister'],
      },
      stageNotes: {
        early: 'Longnail helps you pogo over her ground dash cleanly in Greenpath.',
        mid: 'Mark of Pride outspaces her thread sphere easily.',
        late: 'Quick Slash + Strength melts her 225 HP in a single stagger cycle.',
      },
    },
    'hornet-sentinel': {
      difficulty: 'High',
      tempo: 'Significantly faster recovery with barbed Spike Traps cluttering the air. Clear spikes immediately with Nail or Vengeful Spirit so you retain dodge lanes.',
      healingWindows: 'Only during staggers or right after clearing traps while she winds up Needle Throw from the far corner.',
      nailVsSpell: '65% Nail / 35% Spell. A single horizontal Shade Soul clears multiple floating spike traps while damaging Hornet.',
      keyAttacks: [
        { name: 'Spike Traps', counter: 'Swat nearby spikes right away or sweep a Shade Soul through the cluster.' },
        { name: 'Parry Stance', counter: 'Pause your combo if she holds her needle upright—striking triggers an instant counter-lunge.' },
        { name: 'Chain Dash / Dive', counter: 'Jump and pogo her ground lunge, then Shade Cloak if she follows up mid-air.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'stalwart-shell'],
        mid: ['unbreakable-strength', 'quick-focus', 'longnail'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'spell-twister'],
      },
      stageNotes: {
        early: 'Come back with at least Channelled Nail and 6+ Masks before challenging Kingdom\'s Edge.',
        mid: 'Quick Focus makes stagger heals safe even if a spike lingers nearby.',
        late: 'Shaman Stone Shade Soul wipes traps and chunks her 700 HP rapidly.',
      },
    },
    'mantis-lords': {
      difficulty: 'Moderate',
      tempo: 'Pure call-and-response rhythm. Phase 1 teaches one Lord; Phase 2 pairs two Lords with alternating drops, dashes, and intersecting boomerangs.',
      healingWindows: 'Between Phase 1 and Phase 2 (1–2 Masks), or inside the center gap when both Lords throw high/low boomerangs along the outer walls.',
      nailVsSpell: '80% Nail / 20% Spell. Desolate Dive / Descending Dark during a double dash grants huge i-frames and tags both Lords.',
      keyAttacks: [
        { name: 'Overhead Drop', counter: 'Tap left/right by a step as she spawns overhead, then slash twice before she warps.' },
        { name: 'Horizontal Dash', counter: 'Jump straight up and pogo her back as she glides across the floor.' },
        { name: 'Intersecting Scythes', counter: 'Stand dead center and hop once over the low-crossing rings; heal here if the rings spin wide.' },
      ],
      stageLoadouts: {
        early: ['longnail', 'grubsong', 'steady-body'],
        mid: ['mark-of-pride', 'unbreakable-strength', 'steady-body', 'grubsong'],
        late: ['unbreakable-strength', 'quick-slash', 'mark-of-pride', 'steady-body', 'grubsong'],
      },
      stageNotes: {
        early: 'Longnail + Steady Body makes pogoing their dashes super consistent.',
        mid: 'Mark of Pride shines here—you can punish every drop without stepping into contact hitboxes.',
        late: 'Pure Nail + Quick Slash slices through both Phase 2 Lords effortlessly.',
      },
    },
    'sisters-of-battle': {
      difficulty: 'Extreme',
      tempo: 'Relentless three-way rhythm in Godhome. Never camp the edges; own the center and chain pogos into Descending Dark.',
      healingWindows: 'Almost none during Phase 2. Heal 1 Mask only if all three throw slow wide-arc scythes from opposite walls.',
      nailVsSpell: '65% Nail / 35% Spell. Descending Dark whenever two Sisters dash simultaneously gives 0.4s safety and hits multiple targets.',
      keyAttacks: [
        { name: 'Triple Drop/Dash Mix', counter: 'Keep eyes on the top corners—dash away from vertical drops and pogo horizontal dashes.' },
        { name: 'Synchronized Scythes', counter: 'Use Monarch Wings to float above intersecting arcs or Descending Dark for invulnerability.' },
      ],
      stageLoadouts: {
        early: ['longnail', 'grubsong', 'steady-body'],
        mid: ['mark-of-pride', 'quick-slash', 'grubsong', 'sprintmaster'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'longnail'],
      },
      stageNotes: {
        early: 'Godhome exclusive—practice Mantis Lords first.',
        mid: 'Quick Slash lets you squeeze extra hits between their teleport windows.',
        late: 'Descending Dark with Shaman Stone obliterates clustered Sisters.',
      },
    },
    'soul-master': {
      difficulty: 'Moderate',
      tempo: 'Airborne teleporter who punishes chasing. Stay centered, jump over ground dashes, and punish his 4-orb Orbit pass.',
      healingWindows: 'When the 4 orbiting orbs sweep past you in the center—jump once over the low orb and heal safely while he drifts away. Also heal right before dropping into Phase 2.',
      nailVsSpell: '75% Nail / 25% Spell. Up-slashes and Howling Wraiths when he hovers above you chunk his health fast.',
      keyAttacks: [
        { name: 'Orbital Clock (4 Orbs)', counter: 'Jump over the lowest orb in the middle of the arena, then heal or up-slash as he passes.' },
        { name: 'Fake-Out Dive', counter: 'Never jump too early; dash only once he locks vertically downward.' },
        { name: 'Phase 2 Rapid Slams', counter: 'Chain alternating dashes left/right until he pauses to summon homing orbs, then unleash everything.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'longnail'],
        mid: ['mark-of-pride', 'unbreakable-strength', 'spell-twister'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'spell-twister'],
      },
      stageNotes: {
        early: 'Soul Catcher keeps Focus steady during the orbital opening.',
        mid: 'Mark of Pride makes up-slashing him effortless.',
        late: 'Abyss Shriek melts his Phase 2 pause in seconds.',
      },
    },
    'soul-tyrant': {
      difficulty: 'High',
      tempo: 'Hyper-aggressive Dream version with 6 orbiting orbs, rapid fake-outs, and near-instant slams.',
      healingWindows: 'Heal right after his 6-orb sweep passes center—stand dead center so the returning empty orbs miss you.',
      nailVsSpell: '60% Nail / 40% Spell. Dashmaster or Shade Cloak helps keep pace with his Phase 2 slam frenzy.',
      keyAttacks: [
        { name: '6-Orb Clock', counter: 'Short-hop the single bottom orb in center; immediately heal 1–2 Masks as he clears.' },
        { name: 'Double Fake Dive', counter: 'Walk first, commit Dash only after he falls past mid-screen.' },
        { name: 'Phase 2 Slam Chain', counter: 'Jump + Dash in rhythm (avoid double-jumping blindly) until he rests, then Abyss Shriek.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'dashmaster'],
        mid: ['quick-focus', 'dashmaster', 'unbreakable-strength'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'spell-twister'],
      },
      stageNotes: {
        early: 'Dream fight—return with Monarch Wings and Shade Cloak.',
        mid: 'Dashmaster lowers dash cooldown enough to outpace every Phase 2 dive.',
        late: 'Shaman Stone + Abyss Shriek deletes Phase 2 before he fires 3 orbs.',
      },
    },
    'dung-defender': {
      difficulty: 'Low',
      tempo: 'Bouncy, cheerful arena brawl. Punish him when he bursts out of the ground and use Desolate Dive to force him up early.',
      healingWindows: 'Hug either far corner whenever he dives underground and tosses bouncing dung balls—most bounce right over your head.',
      nailVsSpell: '70% Nail / 30% Spell. Cast Desolate Dive / Descending Dark while he burrows underground to pop him straight out stunned!',
      keyAttacks: [
        { name: 'Subterranean Burrow', counter: 'Cast Dive above his trail to force a pop-out stun, or heal in the corner.' },
        { name: 'Ricochet Roll', counter: 'Stay grounded and juggle/pogo or simply step under his high bounces.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'steady-body', 'grubsong'],
        mid: ['unbreakable-strength', 'shaman-stone', 'steady-body', 'grubsong'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'steady-body'],
      },
      stageNotes: {
        early: 'Steady Body lets you juggle him cleanly without recoil.',
        mid: 'Shaman Stone powers up Desolate Dive pop-outs.',
        late: 'Quick Slash + Strength turns him into a 20-second duel.',
      },
    },
    'white-defender': {
      difficulty: 'High',
      tempo: 'Much faster leaps, 2-Mask scaling on repeated Dream victories, and sudden dung-pillar eruptions.',
      healingWindows: 'Stagger kneels, or cautiously on the far edge when he begins his long ground-burrow barrage (watch for emerging pillars).',
      nailVsSpell: '65% Nail / 35% Spell. Juggling him mid-air with upward Nail slashes and Abyss Shriek prevents his bounce chains.',
      keyAttacks: [
        { name: 'Dung Pillar Eruption', counter: 'Track dust plumes along the floor and stand in the narrow gaps between plumes.' },
        { name: 'Triple Slam', counter: 'Use Descending Dark when trapped between fast bounces and pillars.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'stalwart-shell'],
        mid: ['unbreakable-strength', 'quick-focus', 'longnail'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'longnail'],
      },
      stageNotes: {
        early: 'Requires all three Dreamers defeated first.',
        mid: 'Quick Focus rescues runs when pillars interrupt heals.',
        late: 'Longnail + Quick Slash lets you keep him juggled in mid-air safely.',
      },
    },
    'crystal-guardian': {
      difficulty: 'Low',
      tempo: 'Simple spacing fight on a flat bench room. Jump right behind him whenever he aims a laser.',
      healingWindows: 'Heal right after dodging a horizontal laser beam or during his short post-hop pause.',
      nailVsSpell: '80% Nail / 20% Spell. Stick to his back and slash continuously—watch for ceiling beams.',
      keyAttacks: [
        { name: 'Horizontal Laser', counter: 'Hop over him as his hand glows and slash from behind.' },
        { name: 'Sky Beams', counter: 'Step out of the narrow red warning lines before the beams fire.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'longnail'],
        mid: ['unbreakable-strength', 'quick-slash', 'longnail'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'steady-body'],
      },
      stageNotes: {
        early: 'Easy early bench unlock in Crystal Peak.',
        mid: 'Quick Slash + Strength ends the fight in seconds.',
        late: 'Pure DPS setup shreds his 280 HP before he fires twice.',
      },
    },
    'enraged-guardian': {
      difficulty: 'Moderate',
      tempo: 'Double damage (2 Masks) and rapid-fire lasers. Rhythm is identical to Crystal Guardian—just twice as fast.',
      healingWindows: 'Only immediately after jumping behind his horizontal laser; one Mask at a time unless using Quick Focus.',
      nailVsSpell: '70% Nail / 30% Spell. Shade Cloak cleanly through his horizontal laser or use Descending Dark through overlapping sky beams.',
      keyAttacks: [
        { name: 'Rapid Arm Laser', counter: 'Shade Cloak through him or jump behind his back before the beam snaps.' },
        { name: 'Sky Beam Salvo', counter: 'Stand between red lines and fire Shade Soul while repositioning.' },
      ],
      stageLoadouts: {
        early: ['stalwart-shell', 'grubsong', 'sprintmaster'],
        mid: ['unbreakable-strength', 'quick-focus', 'sharp-shadow'],
        late: ['unbreakable-strength', 'quick-slash', 'sharp-shadow', 'shaman-stone'],
      },
      stageNotes: {
        early: 'Requires Monarch Wings to reach his upper perch.',
        mid: 'Sharp Shadow lets you dash through his laser while dealing free damage.',
        late: 'Quick Slash + Sharp Shadow melts his 450 HP cleanly.',
      },
    },
    'broken-vessel': {
      difficulty: 'Moderate',
      tempo: 'Erratic, fast dash-and-slam sibling with drifting orange Infection Balloons that interrupt heals.',
      healingWindows: 'During staggers ONLY after swatting away active Infection Balloons (or wearing Defender\'s Crest, which pops balloons passively!).',
      nailVsSpell: '70% Nail / 30% Spell. Defender\'s Crest passively vaporizes balloons for 1 Notch; Shade Soul hits him across the floor.',
      keyAttacks: [
        { name: 'Headbang Cascade', counter: 'Keep distance or cast Descending Dark directly beside him for safe i-frames + massive damage.' },
        { name: 'Balloon Spawns', counter: 'Equip Defender\'s Crest or swat balloons immediately before focusing.' },
      ],
      stageLoadouts: {
        early: ['defenders-crest', 'soul-catcher', 'grubsong'],
        mid: ['unbreakable-strength', 'quick-focus', 'defenders-crest', 'steady-body'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'defenders-crest', 'grubsong'],
      },
      stageNotes: {
        early: 'Defender\'s Crest (1 Notch) is the secret MVP here—it pops balloons automatically.',
        mid: 'Quick Focus + Defender\'s Crest makes every stagger a guaranteed 2-Mask heal.',
        late: 'Strength + Quick Slash staggers him repeatedly.',
      },
    },
    'lost-kin': {
      difficulty: 'High',
      tempo: 'Non-stop aggression and constant Infection Balloons. Stay grounded—blindly jumping gets caught by his mid-air dashes.',
      healingWindows: 'Staggers ONLY with Defender\'s Crest or Spore Shroom equipped so balloons pop automatically while you heal.',
      nailVsSpell: '65% Nail / 35% Spell. Steady Body prevents knockback so you can pressure him during jumps without sliding into balloons.',
      keyAttacks: [
        { name: 'Air Dash', counter: 'Dash under or Shade Cloak through, keeping jumps deliberate and low.' },
        { name: 'Relentless Balloons', counter: 'Defender\'s Crest kills balloons on contact while you focus on the boss.' },
      ],
      stageLoadouts: {
        early: ['defenders-crest', 'grubsong', 'stalwart-shell'],
        mid: ['unbreakable-strength', 'quick-focus', 'defenders-crest', 'steady-body'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'defenders-crest', 'steady-body'],
      },
      stageNotes: {
        early: 'Dream Boss—wait until Channelled/Coiled Nail before attempting.',
        mid: 'Defender\'s Crest + Quick Focus turns a chaotic fight into a controlled duel.',
        late: 'Steady Body + Quick Slash locks him down cleanly.',
      },
    },
    'nosk': {
      difficulty: 'Moderate',
      tempo: 'Charges across the stepped floor and clings to the ceiling dripping acid. Use the raised center platform lip as natural cover!',
      healingWindows: 'Tuck right against the raised center platform step—most of Nosk\'s ground charges pass straight over you, letting you heal freely.',
      nailVsSpell: '75% Nail / 25% Spell. Up-slash as he runs over the step; fire Abyss Shriek / Howling Wraiths when he drops from the ceiling.',
      keyAttacks: [
        { name: 'Floor Charge', counter: 'Hug the side of the center platform ledge and slash upward as he clears your head.' },
        { name: 'Ceiling Rain', counter: 'Walk steadily in one direction across the room so every acid drop misses behind you.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'longnail'],
        mid: ['unbreakable-strength', 'mark-of-pride', 'grubsong', 'steady-body'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'longnail'],
      },
      stageNotes: {
        early: 'Longnail reaches him cleanly from the safety of the center ledge.',
        mid: 'Mark of Pride up-slashes tag him every pass.',
        late: 'Abyss Shriek chunks him whenever he lands from the roof.',
      },
    },
    'watcher-knights': {
      difficulty: 'High',
      tempo: 'Six armored knights fought two at a time. Break the secret chandelier above the arena beforehand to permanently crush one Knight (5 instead of 6)!',
      healingWindows: 'Very tight—only heal 1 Mask immediately after killing one Knight before the next spawns, or use Quick Focus while both roll far away.',
      nailVsSpell: '45% Nail / 55% Spell. Descending Dark hits BOTH Knights at once through their invulnerable roll shells and grants critical i-frames!',
      keyAttacks: [
        { name: 'Double Roll / Bounce', counter: 'Never get sandwiched—use Descending Dark when cornered to escape unscathed and damage both.' },
        { name: 'Twin Nail Slash', counter: 'Bait the slash, Shade Cloak behind, or pogo above their heads.' },
      ],
      stageLoadouts: {
        early: ['shaman-stone', 'grubsong'],
        mid: ['shaman-stone', 'spell-twister', 'quick-focus'],
        late: ['shaman-stone', 'spell-twister', 'unbreakable-strength', 'quick-slash'],
      },
      stageNotes: {
        early: 'Secret tip: break the ceiling wall just before the arena to cut the chandelier and drop the count from 6 to 5.',
        mid: 'Shaman Stone + Spell Twister lets you spam Descending Dark through both Knights.',
        late: 'Hybrid Spellblade (Shaman + Strength + Quick Slash) melts each pair before they desync.',
      },
    },
    'uumuu': {
      difficulty: 'Moderate',
      tempo: 'Platforming puzzle-boss over acid. Dodge lightning trails calmly until Quirrel (in story) slashes the shell—or knock an Ooma core into Uumuu in Godhome.',
      healingWindows: 'On the lowest middle platforms while Uumuu circles the ceiling, or just after dodging an electric chase salvo.',
      nailVsSpell: '50% Nail / 50% Spell. Burst down the exposed core with Abyss Shriek / Shade Soul + Strength slashes during each brief vulnerable window.',
      keyAttacks: [
        { name: 'Chasing Lightning', counter: 'Keep moving along a wide circular loop around the platforms—never double back.' },
        { name: 'Room Lightning Grid', counter: 'Check safe platform pockets for a split second before sparks detonate.' },
      ],
      stageLoadouts: {
        early: ['shaman-stone', 'grubsong'],
        mid: ['shaman-stone', 'unbreakable-strength', 'longnail'],
        late: ['shaman-stone', 'unbreakable-strength', 'quick-slash', 'spell-twister'],
      },
      stageNotes: {
        early: 'Save all Soul for when Quirrel pops Uumuu\'s shield.',
        mid: 'Shaman Stone boosts Abyss Shriek to 120 damage per vulnerable window.',
        late: 'In Godhome, use Shade Soul to snipe explosive Oomas directly into Uumuu.',
      },
    },
    'traitor-lord': {
      difficulty: 'High',
      tempo: 'Every contact and attack deals 2 Masks. Stick close to him—staying close baits simple melee dashes & dives instead of boomerang rings.',
      healingWindows: 'Extremely scarce; equip Sharp Shadow or Quick Focus, or bring Cloth for story assistance.',
      nailVsSpell: '75% Nail / 25% Spell. Shade Cloak timing is the entire fight: dash straight THROUGH his horizontal lunge and immediately turn to slash.',
      keyAttacks: [
        { name: 'Ground Lunge', counter: 'Shade Cloak forward through him as he crouches; punish 3 times.' },
        { name: 'Diagonal Dive', counter: 'Walk directly underneath his jump without wasting Shade Cloak so it stays ready for the Shockwave.' },
        { name: 'Shockwave Wall', counter: 'Requires Shade Cloak! Dash cleanly through the advancing white wall.' },
      ],
      stageLoadouts: {
        early: ['stalwart-shell', 'grubsong', 'steady-body'],
        mid: ['sharp-shadow', 'unbreakable-strength', 'quick-focus'],
        late: ['unbreakable-strength', 'quick-slash', 'sharp-shadow', 'mark-of-pride'],
      },
      stageNotes: {
        early: 'Impossible to reach without Shade Cloak.',
        mid: 'Sharp Shadow turns every Shade Cloak dodge into free Nail damage.',
        late: 'Quick Slash + Strength + Sharp Shadow ends him in ~20 seconds.',
      },
    },
    'collector': {
      difficulty: 'Moderate',
      tempo: 'Add-control DPS check. One-shotting jar spawns with Pure/Coiled Nail + Strength completely neutralizes the fight.',
      healingWindows: 'Heal right after clearing a wave of jars while the Collector hops slowly across the arena.',
      nailVsSpell: '80% Nail / 20% Spell. Equip Unbreakable Strength so Primal Aspids & Baldur spawns die in a single Nail swing!',
      keyAttacks: [
        { name: 'Jar Drop Waves', counter: 'Stand beneath falling shadows and slash each enemy the instant the glass breaks.' },
        { name: 'Leap Grab', counter: 'Step cleanly beside his shadow; strike twice before he jumps into the ceiling.' },
      ],
      stageLoadouts: {
        early: ['unbreakable-strength', 'grubsong'],
        mid: ['unbreakable-strength', 'quick-slash', 'longnail'],
        late: ['unbreakable-strength', 'quick-slash', 'mark-of-pride', 'steady-body', 'grubsong'],
      },
      stageNotes: {
        early: 'Fragile/Unbreakable Strength is the #1 priority to one-shot jar adds.',
        mid: 'Quick Slash + Strength clears jars faster than he can drop them.',
        late: 'Steady Body lets you chase his hops without losing melee uptime.',
      },
    },
    'hive-knight': {
      difficulty: 'Moderate',
      tempo: 'Swift teleporting duelist with bouncing bee swarms and spike orbs. Dash through his teleport lunges and use Descending Dark if cornered by bees.',
      healingWindows: 'Short pause right after the Bee Swarm flies past, or heal 1 Mask across the room during Spike Orb detonation.',
      nailVsSpell: '75% Nail / 25% Spell. Shade Soul snipes him while spike spheres are active.',
      keyAttacks: [
        { name: 'Teleport Lunge', counter: 'Jump + pogo or Shade Cloak straight through his horizontal stab.' },
        { name: 'Honey Spike Globes', counter: 'Watch the 8-way needle lines and stand in the safe lanes.' },
        { name: 'Swarming Bees', counter: 'Jump over diving bees or cast Descending Dark for panic i-frames.' },
      ],
      stageLoadouts: {
        early: ['longnail', 'grubsong', 'steady-body'],
        mid: ['unbreakable-strength', 'sharp-shadow', 'quick-focus'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'sharp-shadow'],
      },
      stageNotes: {
        early: 'Requires Tram Pass & Monarch Wings to enter the Hive comfortably.',
        mid: 'Sharp Shadow counters his frequent teleport lunges.',
        late: 'Pure aggressive Nail + Spell setup ends him before Phase 3 swarms stack up.',
      },
    },
    'troupe-master-grimm': {
      difficulty: 'High',
      tempo: 'Formal, razor-clean dance. Bow back at the start! Never chase him—wait in center, counter each telegraphed move once or twice, and reset.',
      healingWindows: 'Heal 1–2 Masks safely during his Cloaked Floor Spikes attack (stand squarely between spikes).',
      nailVsSpell: '65% Nail / 35% Spell. Abyss Shriek right under him during Pufferfish or after Uppercut fireballs.',
      keyAttacks: [
        { name: 'Fire Bats (3 Bats)', counter: 'Short-hop the first low bat, dash forward toward Grimm, and strike twice.' },
        { name: 'Dive Kick -> Lunge', counter: 'Jump over his diagonal dive, pogo his follow-up dash.' },
        { name: 'Pufferfish Bullet Hell', counter: 'Hug either far edge and short-hop incoming bottom rows cleanly.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'grubsong', 'steady-body'],
        mid: ['unbreakable-strength', 'quick-focus', 'longnail'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'spell-twister'],
      },
      stageNotes: {
        early: 'Wait until at least Channelled Nail and Shade Cloak.',
        mid: 'Quick Focus lets you heal easily between floor spike windows.',
        late: 'Shaman Stone + Abyss Shriek chunks him during pufferfish transitions.',
      },
    },
    'nightmare-king-grimm': {
      difficulty: 'Extreme',
      tempo: '2-Mask damage at lightning speed—yet 100% deterministic. Learn one clean muscle-memory answer per attack and never improvise.',
      healingWindows: 'Only 1 Mask during the 4-tick Floor Spikes (with Quick Focus, up to 2) OR 2–3 Masks during the brief Bat-swarm stagger.',
      nailVsSpell: '75% Nail / 25% Spell. Great Slash / Nailmaster\'s Glory shines here since each opening only allows 1–2 hits; Abyss Shriek after Flame Pillars.',
      keyAttacks: [
        { name: '4 Flame Pillars', counter: 'Walk slowly across the floor to bait 4 pillars close together, then dash in and Abyss Shriek beneath him.' },
        { name: '4 Fire Bats', counter: 'Hop over the 2nd bat, dash smoothly through the middle gap, and hit him twice.' },
        { name: 'Uppercut -> Rain', counter: 'Shade Cloak through his lunge (or step back + hit), then stand just beside his takeoff point—the center fireball falls straight down.' },
      ],
      stageLoadouts: {
        early: ['nailmasters-glory', 'grubsong', 'dashmaster'],
        mid: ['unbreakable-strength', 'quick-focus', 'nailmasters-glory', 'grubsong'],
        late: ['unbreakable-strength', 'shaman-stone', 'quick-focus', 'longnail'],
      },
      stageNotes: {
        early: 'Endgame Dream duel—do not attempt before Pure Nail & full Masks.',
        mid: 'Nailmaster\'s Glory lets every Flame Pillar or Bat punish land a 2.5× Great Slash.',
        late: 'Quick Focus + Strength + Shaman Stone balances reliable stagger heals with fast phase clears.',
      },
    },
    'the-hollow-knight': {
      difficulty: 'Moderate',
      tempo: 'Emotional story finale. Punish his triple slashes with pogos, and treat self-stabbing phases as free Soul/Dream Nail moments (note: hits deal 1 damage during self-stabs).',
      healingWindows: 'During his chest self-stab animation (heal 2–3 Masks comfortably) or stagger kneels.',
      nailVsSpell: '70% Nail / 30% Spell. Descending Dark when he slams down with Flame Pillars or bounces wildly across the chamber.',
      keyAttacks: [
        { name: 'Triple Slash', counter: 'Jump and pogo over his head or Shade Cloak behind him.' },
        { name: 'Parry Counter', counter: 'Stop swinging when he holds his nail diagonally in front—if triggered, Shade Cloak through the lunge.' },
        { name: 'Infection Slam & Pillars', counter: 'Position between pillar telegraphs or cast Descending Dark for i-frames.' },
      ],
      stageLoadouts: {
        early: ['soul-catcher', 'grubsong', 'steady-body'],
        mid: ['unbreakable-strength', 'quick-slash', 'longnail'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'longnail'],
      },
      stageNotes: {
        early: 'Possible to beat with basic upgrades if you pogo consistently.',
        mid: 'Quick Slash + Strength clears the fight before Phase 3 gets chaotic.',
        late: 'If challenging The Radiance next, tune your loadout for Radiance (Shaman Stone + Quick Slash + Strength)!',
      },
    },
    'the-radiance': {
      difficulty: 'Extreme',
      tempo: 'Vertical aerial duel with 2-Mask hits. Your main goal is dodging cleanly first—punish only when she hovers above a reachable platform.',
      healingWindows: 'Between Phase 3 (Sword Rain) and Phase 4 (Platforms)—you get a generous full heal pause right as the platforms rise!',
      nailVsSpell: '40% Nail / 60% Spell. Shaman Stone + Abyss Shriek deals 120 damage per cast and dominates Phases 1, 2, and 4.',
      keyAttacks: [
        { name: 'Wall of Light', counter: 'Wait until the beam reaches mid-screen and Shade Cloak cleanly through it before it crosses you.' },
        { name: 'Homing Orbs', counter: 'Lead orbs downward into the floor/platforms so they shatter immediately.' },
        { name: 'Phase 4 Platforms', counter: 'Wait patiently on the bottom-center platform—let her teleport to you, then spam Abyss Shriek.' },
      ],
      stageLoadouts: {
        early: ['shaman-stone', 'grubsong'],
        mid: ['shaman-stone', 'spell-twister', 'quick-focus'],
        late: ['shaman-stone', 'unbreakable-strength', 'quick-slash', 'spell-twister'],
      },
      stageNotes: {
        early: 'Requires Void Heart and defeating the Hollow Knight first.',
        mid: 'Shaman Stone + Spell Twister gives maximum Abyss Shriek casts per Soul bar.',
        late: 'Quick Slash refills Soul on platform arrivals so you can chain 3–4 Abyss Shrieks.',
      },
    },
    'absolute-radiance': {
      difficulty: 'Extreme',
      tempo: 'Peak challenge of Hallownest. Overlapping hazards require proactive Shade Cloak preservation and Descending Dark to break floor spikes.',
      healingWindows: 'Full heal window before Phase 4 Platforms; cautious 1-Mask heals during slow Beam Bursts with Quick Focus.',
      nailVsSpell: '45% Nail / 55% Spell. Cast Descending Dark directly onto floor spikes to erase them immediately; Abyss Shriek melts her floating phases.',
      keyAttacks: [
        { name: 'Overlapping Light Wall + Swords', counter: 'Shade Cloak through the Light Wall early so you never get pinned against falling swords.' },
        { name: 'The Climb (Phase 5)', counter: 'Jump outward away from the platform, bait the laser aim in mid-air, then double-jump back in.' },
        { name: 'Final Orb Phase', counter: 'Pogo cleanly above her head—most homing orbs spawn and despawn off the top of the screen!' },
      ],
      stageLoadouts: {
        early: ['shaman-stone', 'grubsong'],
        mid: ['shaman-stone', 'quick-focus', 'spell-twister'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'spell-twister'],
      },
      stageNotes: {
        early: 'Pantheon of Hallownest finale—requires endgame mastery.',
        mid: 'Quick Focus + Deep Focus is a popular Pantheon safety alternative for learning.',
        late: 'Strength + Quick Slash + Shaman Stone + Spell Twister is the gold-standard P5 closer.',
      },
    },
    'pure-vessel': {
      difficulty: 'Extreme',
      tempo: 'Fastest ground-and-air duel in Godhome with 2-Mask hits. Jump preemptively before almost every telegraph—airborne spacing counters 4 of its 5 moves!',
      healingWindows: 'Staggers ONLY (1 Mask safely, 2 with Quick Focus). Never heal during Focus circles unless well outside.',
      nailVsSpell: '80% Nail / 20% Spell. Jump + pogo over Triple Slash and Lunge; Shade Cloak through Soul Daggers; Descending Dark over Void Tendrils.',
      keyAttacks: [
        { name: 'Triple Slash / Lunge', counter: 'Pre-jump and pogo downward off its crown—never try to out-walk the reach.' },
        { name: 'Soul Daggers', counter: 'Shade Cloak forward straight through the fan of daggers and strike twice.' },
        { name: 'Focus Orb + Void Tendrils', counter: 'Dash outside the big white ring (fire Shade Soul in), and double-jump + pogo over Void Tendrils.' },
      ],
      stageLoadouts: {
        early: ['mark-of-pride', 'grubsong'],
        mid: ['unbreakable-strength', 'mark-of-pride', 'longnail'],
        late: ['unbreakable-strength', 'quick-slash', 'mark-of-pride', 'sharp-shadow'],
      },
      stageNotes: {
        early: 'Pantheon of the Knight finale.',
        mid: 'Mark of Pride makes pogoing Triple Slashes vastly safer.',
        late: 'Sharp Shadow extends your Shade Cloak distance cleanly past Soul Daggers and Lunges.',
      },
    },
    'grey-prince-zote': {
      difficulty: 'High',
      tempo: 'Chaotic movement with misleading fake-out leaps and Zoteling spawns. Clear Zotelings and volatile Zotes immediately before watching Zote himself.',
      healingWindows: 'Staggers only—or cautiously right after Descending Dark clears the floor.',
      nailVsSpell: '60% Nail / 40% Spell. Descending Dark is your panic button whenever Zote disappears through the ceiling into a sudden slam.',
      keyAttacks: [
        { name: 'Ceiling Slam', counter: 'Wait half a beat as he falls off-screen, then cast Descending Dark for guaranteed i-frames + shockwave damage.' },
        { name: 'Flailing Nail Charge', counter: 'Jump + pogo cleanly on top of his head until he trips.' },
      ],
      stageLoadouts: {
        early: ['unbreakable-strength', 'grubsong'],
        mid: ['unbreakable-strength', 'shaman-stone', 'grubsong', 'steady-body'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'longnail'],
      },
      stageNotes: {
        early: 'Wait until you have Pure Nail and Descending Dark.',
        mid: 'Strength + Shaman Stone cuts through Zotelings and Zote rapidly.',
        late: 'Strength 1-shots Zotelings; Descending Dark neutralizes ceiling slams.',
      },
    },
    'great-nailsage-sly': {
      difficulty: 'High',
      tempo: 'Tiny hitbox, giant Nail reach. Bait his 3-hit combo (`slash -> slash -> spin`), step just outside, walk in for 1–2 hits, and immediately back off.',
      healingWindows: 'Staggers between his Phase 1 and Phase 2 transitions (heal 2 Masks cleanly).',
      nailVsSpell: '70% Nail / 30% Spell. Great Slash / Nailmaster\'s Glory matches his hit-and-run tempo; Shade Soul tags him safely across the room.',
      keyAttacks: [
        { name: '2-Slash + Spin Combo', counter: 'Dash away from the first two slashes, dodge the airborne spin, then punish his landing.' },
        { name: 'Phase 2 Ricochet Spin', counter: 'Stand still in center, dash slightly away as he pauses near you, then turn and hit once (or Great Slash!).' },
      ],
      stageLoadouts: {
        early: ['mark-of-pride', 'nailmasters-glory'],
        mid: ['unbreakable-strength', 'mark-of-pride', 'nailmasters-glory', 'grubsong'],
        late: ['unbreakable-strength', 'mark-of-pride', 'quick-slash', 'nailmasters-glory', 'steady-body'],
      },
      stageNotes: {
        early: 'Mark of Pride is mandatory here—his tiny hitbox punishes short Nail range.',
        mid: 'Great Slash cleanly tags his Phase 2 spin pauses.',
        late: 'Mark of Pride + Strength + Nailmaster\'s Glory dominates both phases.',
      },
    },
    'brothers-oro-and-mato': {
      difficulty: 'Moderate',
      tempo: 'Two-on-one duel in Phase 2. Keep BOTH brothers on the same side of you—never stand between them!',
      healingWindows: 'During Phase 1 -> Phase 2 bow transition, or on the far edge when only one brother charges a Nail Art.',
      nailVsSpell: '60% Nail / 40% Spell. Shade Soul pierces both brothers at once when lined up; Descending Dark breaks double-flank pinches.',
      keyAttacks: [
        { name: 'Alternating Dash/Cyclone', counter: 'Keep both on your left or right; pogo the rushing brother and Shade Cloak if flanked.' },
      ],
      stageLoadouts: {
        early: ['shaman-stone', 'grubsong'],
        mid: ['unbreakable-strength', 'shaman-stone', 'spell-twister'],
        late: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'spell-twister'],
      },
      stageNotes: {
        early: 'Pantheon of the Master finale.',
        mid: 'Shaman Stone Shade Soul hits both brothers together.',
        late: 'Descending Dark trivializes corner traps when both leap at once.',
      },
    },
    'paintmaster-sheo': {
      difficulty: 'Moderate',
      tempo: 'Color-coded telegraphs! Watch his paintbrush tip—pink, blue, yellow, or red tells you the exact arc before he swings.',
      healingWindows: 'During his long corner paint-arc pauses if you\'re standing on the opposite side.',
      nailVsSpell: '75% Nail / 25% Spell. Punish his Red Great Slash recovery with 2–3 hits and back out before he teleports.',
      keyAttacks: [
        { name: 'Blue Paint Lob', counter: 'Dash straight under his arc toward him—the paint drops behind you while you score free hits.' },
        { name: 'Pink Stab / Yellow Slam', counter: 'Jump over Pink lines; step between Yellow ceiling arcs.' },
      ],
      stageLoadouts: {
        early: ['longnail', 'grubsong', 'steady-body'],
        mid: ['unbreakable-strength', 'mark-of-pride', 'nailmasters-glory', 'steady-body'],
        late: ['unbreakable-strength', 'quick-slash', 'mark-of-pride', 'steady-body', 'grubsong'],
      },
      stageNotes: {
        early: 'Pantheon of the Artist finale.',
        mid: 'Mark of Pride keeps you comfortable outside his brush sweep.',
        late: 'Quick Slash + Strength ends his 950 HP quickly.',
      },
    },
  };

  var TAG_TACTICS = {
    aerial: {
      label: 'Aerial Control',
      tempoTip: 'Boss hovers or flies out of standard ground reach—resist reckless chasing and let it swoop into upward slashes.',
      healTip: 'Watch overhead shadows before focusing; heal only when the boss drifts to the far upper corner.',
      spellTip: 'Howling Wraiths / Abyss Shriek dominates hovering enemies, dealing massive multi-hit burst upward.',
      attacks: [
        { name: 'Airborne Swoop', counter: 'Hold ground until the dive commits, step under, and up-slash or Abyss Shriek.' },
      ],
      preferredCharms: ['shaman-stone', 'mark-of-pride', 'longnail', 'spell-twister'],
    },
    fast: {
      label: 'High Tempo',
      tempoTip: 'Rapid dash recoveries punish greedy 4-hit combos—commit to 1–2 hits per opening and reset spacing.',
      healTip: 'Single-Mask heals only during staggers unless equipped with Quick Focus.',
      spellTip: 'Use Shade Cloak or Descending Dark i-frames to maintain tempo without taking contact damage.',
      attacks: [
        { name: 'Quick Lunge', counter: 'Pre-jump to pogo over horizontal charges or Shade Cloak straight through.' },
      ],
      preferredCharms: ['quick-slash', 'sharp-shadow', 'quick-focus', 'unbreakable-strength'],
    },
    'heavy-hitter': {
      label: 'Heavy Impact',
      tempoTip: 'High damage or 2-Mask swings demand patience—prioritize clean dodges over squeezing extra Nail hits.',
      healTip: 'Recover after wide swing animations or use Fragile/Unbreakable Heart to add error margin.',
      spellTip: 'Descending Dark grants ~0.4s of invulnerability through slams and shockwaves.',
      attacks: [
        { name: 'Heavy Slam / Shockwave', counter: 'Jump early over ground waves and punish recovery frames.' },
      ],
      preferredCharms: ['unbreakable-heart', 'quick-focus', 'unbreakable-strength', 'shaman-stone'],
    },
    'spawns-adds': {
      label: 'Add Control',
      tempoTip: 'Clear summoned minions the instant they spawn so they cannot trap your landing lanes.',
      healTip: 'Never focus while active minions are drifting toward you—clear the room first.',
      spellTip: 'Shade Soul clears lines of adds while still hitting the boss behind them.',
      attacks: [
        { name: 'Minion Wave', counter: 'Equip Unbreakable Strength to 1-shot adds, or sweep Shade Soul across spawns.' },
      ],
      preferredCharms: ['unbreakable-strength', 'quick-slash', 'shaman-stone', 'defenders-crest'],
    },
    'ground-control': {
      label: 'Ground Dominance',
      tempoTip: 'Keep center-stage control so you never get pinned against arena corners.',
      healTip: 'Cross cleanly to the opposite edge before attempting a Focus.',
      spellTip: 'Pogoing overhead keeps you safe from ground sweeps while building Soul rapidly.',
      attacks: [
        { name: 'Arena Charge', counter: 'Hop and down-slash (pogo) over the boss as it crosses the floor.' },
      ],
      preferredCharms: ['mark-of-pride', 'steady-body', 'quick-slash', 'unbreakable-strength'],
    },
    'dream-boss': {
      label: 'Dream Encounter',
      tempoTip: 'Dream deaths do not break Fragile charms or drop Shade—push aggressive Nail + Spell builds freely.',
      healTip: 'Use Dream Wielder or Quick Focus during brief lulls to sustain long fights.',
      spellTip: 'Dream Warriors hover erratically—Abyss Shriek and Great Slash hit far more reliably than rapid spam.',
      attacks: [
        { name: 'Dream Barrage', counter: 'Keep eyes on your Knight\'s hitbox and weave smoothly rather than panic-dashing.' },
      ],
      preferredCharms: ['unbreakable-strength', 'shaman-stone', 'nailmasters-glory', 'quick-focus'],
    },
    teleporter: {
      label: 'Teleport Evasion',
      tempoTip: 'Boss repositions frequently—Nailmaster\'s Glory (Great/Dash Slash) maximizes burst per brief appearance.',
      healTip: 'Begin healing right as the boss vanishes if no lingering projectiles remain.',
      spellTip: 'Snipe across the room with Shade Soul immediately as it materializes.',
      attacks: [
        { name: 'Blink Reposition', counter: 'Charge Nail Art while waiting for the teleport flash, then release immediately.' },
      ],
      preferredCharms: ['nailmasters-glory', 'shaman-stone', 'dashmaster', 'spell-twister'],
    },
    'projectile-heavy': {
      label: 'Bullet / Projectile Control',
      tempoTip: 'Read projectile spawn trajectories first; step through wide gaps instead of wasting Shade Cloak.',
      healTip: 'Shape of Unn or Quick Focus lets you slip between slow projectile patterns while healing.',
      spellTip: 'Dreamshield can intercept stray projectiles while you focus on positioning.',
      attacks: [
        { name: 'Projectile Volley', counter: 'Move deliberately perpendicular to incoming shots and punish during reload.' },
      ],
      preferredCharms: ['quick-focus', 'shape-of-unn', 'shaman-stone', 'dreamshield'],
    },
    'hazard-arena': {
      label: 'Arena Hazards',
      tempoTip: 'Conserve Monarch Wings for floor spikes, acid, or missing platforms—never burn double-jump unnecessarily.',
      healTip: 'Only heal on safe solid anchor platforms away from hazards.',
      spellTip: 'Ranged Shade Soul keeps DPS flowing when hazards temporarily block melee access.',
      attacks: [
        { name: 'Environmental Threat', counter: 'Anchor yourself on center platforms and control camera awareness.' },
      ],
      preferredCharms: ['shaman-stone', 'grubsong', 'mark-of-pride', 'unbreakable-heart'],
    },
  };

  var SYNERGIES = [
    { id: 'nail-pinnacle', name: 'Peak Nail DPS', charms: ['quick-slash', 'unbreakable-strength'], type: 'positive', bonus: '+50% Nail damage combined with rapid swing speed produces the highest sustained physical DPS in Hallownest.' },
    { id: 'long-reach', name: 'Titan Reach', charms: ['mark-of-pride', 'longnail'], type: 'positive', bonus: 'Stacks Nail length by +40% total, allowing effortless pogoing and safe spacing against Sly or Pure Vessel.' },
    { id: 'arcane-core', name: 'Arcane Caster Core', charms: ['shaman-stone', 'spell-twister'], type: 'positive', bonus: '33–50% stronger spells at just 24 Soul per cast (4 spells on a full Soul vessel instead of 3).' },
    { id: 'abyssal-battery', name: 'Abyssal Soul Battery', charms: ['soul-eater', 'spell-twister'], type: 'positive', bonus: 'Nearly every single Nail hit funds a full 24-Soul discounted spell cast—endless Abyss Shriek & Descending Dark loops.' },
    { id: 'soul-engine', name: 'Weaver Soul Engine', charms: ['grubsong', 'weaversong'], type: 'positive', bonus: 'Every Weaverling hit generates +3 Soul passively, letting you cast spells or heal without swinging your Nail.' },
    { id: 'swift-weavers', name: 'Frenzied Weavers', charms: ['weaversong', 'sprintmaster'], type: 'positive', bonus: 'Weaverlings move 50% faster and leap higher, landing hits far more consistently on mobile bosses.' },
    { id: 'toxic-flukes', name: 'Volatile Fluke Cloud', charms: ['defenders-crest', 'flukenest'], type: 'positive', bonus: 'Merges flukes into a single massive explosive dung-fluke that bursts into a lingering toxic cloud.' },
    { id: 'toxic-hatchlings', name: 'Blighted Hatchlings', charms: ['defenders-crest', 'glowing-womb'], type: 'positive', bonus: 'Hatchlings deal slightly less impact damage in exchange for an exploding toxic cloud that damages grouped foes.' },
    { id: 'toxic-spores', name: 'Plague Spores', charms: ['defenders-crest', 'spore-shroom'], type: 'positive', bonus: 'Increases spore damage and tints the cloud into a dense heroic haze that melts adds while you heal.' },
    { id: 'nimble-heal', name: 'Nimble Unn Focus', charms: ['shape-of-unn', 'quick-focus'], type: 'positive', bonus: 'Doubles your crawling speed while transformed by Unn, letting you weave effortlessly under bosses mid-heal.' },
    { id: 'armored-unn', name: 'Shelled Slug', charms: ['shape-of-unn', 'baldur-shell'], type: 'positive', bonus: 'Provides moving evasion plus an emergency 4-hit protective shell during risky heal attempts.' },
    { id: 'balanced-double-heal', name: 'Balanced Double Focus', charms: ['quick-focus', 'deep-focus'], type: 'positive', bonus: 'Restores Deep Focus back to normal Focus cast speed while still healing 2 Masks for 33 Soul.' },
    { id: 'shadow-surge', name: 'Abyssal Dash Strike', charms: ['dashmaster', 'sharp-shadow'], type: 'positive', bonus: 'Boosts Sharp Shadow dash damage from 1.0× to 1.5× Nail damage and reduces dash cooldown.' },
    { id: 'wind-runner', name: 'Hallownest Sprinter', charms: ['dashmaster', 'sprintmaster'], type: 'positive', bonus: 'Combines faster ground speed with rapid downward & lateral dashes for unmatched arena traversal.' },
    { id: 'razor-tempo', name: 'Relentless Blade', charms: ['steady-body', 'quick-slash'], type: 'positive', bonus: 'Eliminates self-knockback so Quick Slash lands every rapid follow-up swing without pushing out of range.' },
    { id: 'lifeblood-fortress', name: 'Lifeblood Bastion', charms: ['jonis-blessing', 'lifeblood-core'], type: 'positive', bonus: 'Stacks massive temporary blue health reserves for zero-heal Pantheon blitzes or Radiance attempts.' },
    { id: 'elegy-fury', name: 'Crimson Elegy', charms: ['grubberflys-elegy', 'fury-of-the-fallen'], type: 'positive', bonus: 'At 1 Mask, Fury activates red Grubberfly beams for devastating ranged Nail damage.' },
    { id: 'hive-attrition', name: 'Passive Attrition', charms: ['hiveblood', 'grubsong'], type: 'positive', bonus: 'Passive Mask regeneration paired with hit-triggered Soul generation makes platforming gauntlets nearly unkillable.' },
    { id: 'anti-joni-heal', name: 'Anti-Synergy: Joni\'s Blessing + Focus Healing', charms: ['jonis-blessing', 'quick-focus'], type: 'warning', bonus: 'Joni\'s Blessing disables Focus healing completely—Quick Focus notches provide zero value here.' },
    { id: 'anti-joni-deep', name: 'Anti-Synergy: Joni\'s Blessing + Deep Focus', charms: ['jonis-blessing', 'deep-focus'], type: 'warning', bonus: 'Joni\'s Blessing prevents Focus healing—Deep Focus wastes 4 Notches.' },
    { id: 'anti-joni-unn', name: 'Anti-Synergy: Joni\'s Blessing + Shape of Unn', charms: ['jonis-blessing', 'shape-of-unn'], type: 'warning', bonus: 'You cannot Focus to trigger Shape of Unn while blessed by Joni.' },
    { id: 'anti-elegy-fury-heart', name: 'Exploration Utility in Combat Build', charms: ['wayward-compass'], type: 'warning', bonus: 'Wayward Compass provides zero combat benefit inside boss arenas—swap for Steady Body, Grubsong, or Nailmaster\'s Glory.' },
  ];

  // Region percentage coordinates aligned to ./assets/hallownest-map.jpg (1600x1130)
  var MAP_REGIONS = [
    { id: 'howling-cliffs', name: 'Howling Cliffs', tier: 'Surface', x1: 14, y1: 16, x2: 29, y2: 27 },
    { id: 'dirtmouth', name: 'Dirtmouth', tier: 'Surface', x1: 35, y1: 19, x2: 47, y2: 28 },
    { id: 'crystal-peak', name: 'Crystal Peak', tier: 'Upper Caverns', x1: 59, y1: 17, x2: 75, y2: 33 },
    { id: 'greenpath', name: 'Greenpath', tier: 'Upper Caverns', x1: 8, y1: 32, x2: 33, y2: 43 },
    { id: 'forgotten-crossroads', name: 'Forgotten Crossroads', tier: 'Upper Caverns', x1: 39, y1: 32, x2: 57, y2: 48 },
    { id: 'resting-grounds', name: 'Resting Grounds', tier: 'Upper Caverns', x1: 68, y1: 33, x2: 88, y2: 44 },
    { id: 'queens-gardens', name: "Queen's Gardens", tier: 'Heart of Hallownest', x1: 11, y1: 48, x2: 25, y2: 62 },
    { id: 'fog-canyon', name: 'Fog Canyon', tier: 'Heart of Hallownest', x1: 29, y1: 45, x2: 38, y2: 59 },
    { id: 'fungal-wastes', name: 'Fungal Wastes', tier: 'Heart of Hallownest', x1: 36, y1: 55, x2: 48, y2: 74 },
    { id: 'city-of-tears', name: 'City of Tears', tier: 'Heart of Hallownest', x1: 52, y1: 49, x2: 75, y2: 67 },
    { id: 'kingdoms-edge', name: "Kingdom's Edge", tier: 'Heart of Hallownest', x1: 80, y1: 51, x2: 94, y2: 81 },
    { id: 'deepnest', name: 'Deepnest', tier: 'Sunken Depths', x1: 8, y1: 68, x2: 34, y2: 86 },
    { id: 'royal-waterways', name: 'Royal Waterways', tier: 'Sunken Depths', x1: 51, y1: 70, x2: 73, y2: 78 },
    { id: 'ancient-basin', name: 'Ancient Basin', tier: 'Sunken Depths', x1: 48, y1: 86, x2: 69, y2: 93 },
    { id: 'the-abyss', name: 'The Abyss', tier: 'The Void', x1: 50, y1: 93.5, x2: 63, y2: 97 },
    { id: 'godhome', name: 'Godhome & Dream Realm', tier: 'Dream Strata', x1: 82, y1: 10, x2: 94, y2: 24 },
  ];

  // Exact landmark pin placements (x%, y%) on ./assets/hallownest-map.jpg
  var EXACT_PIN_COORDS = {
    // Bosses at exact iconic landmarks
    'false-knight': [49, 43],
    'failed-champion': [51, 41],
    'the-hollow-knight': [52, 31],
    'the-radiance': [54, 29],
    'gruz-mother': [55, 45],
    'brooding-mawlek': [42, 43],
    'hornet-protector': [26, 36],
    'massive-moss-charger': [21, 38],
    'vengefly-king': [16, 33],
    'no-eyes': [33, 42],
    'mantis-lords': [38, 73],
    'soul-master': [60, 55],
    'soul-tyrant': [62, 53],
    'soul-warrior': [58, 57],
    'watcher-knights': [69, 54],
    'collector': [73, 56],
    'uumuu': [35, 54],
    'traitor-lord': [19, 52],
    'marmu': [13, 52],
    'crystal-guardian': [64, 25],
    'enraged-guardian': [66, 21],
    'dung-defender': [60, 74],
    'white-defender': [63, 73],
    'flukemarm': [55, 76],
    'broken-vessel': [53, 89],
    'lost-kin': [56, 88],
    'nosk': [22, 79],
    'galien': [18, 72],
    'elder-hu': [42, 60],
    'xero': [75, 36],
    'gorb': [23, 21],
    'markoth': [84, 58],
    'hornet-sentinel': [89, 57],
    'hive-knight': [85, 78],
    'god-tamer': [83, 49],
    'zote-the-mighty': [81, 50],
    'troupe-master-grimm': [39, 22],
    'grey-prince-zote': [43, 23],
    'nightmare-king-grimm': [41, 19],
    'absolute-radiance': [88, 12],
    'pure-vessel': [85, 16],
    'sisters-of-battle': [91, 16],
    'brothers-oro-and-mato': [84, 21],
    'paintmaster-sheo': [89, 21],
    'great-nailsage-sly': [93, 20],
    'winged-nosk': [87, 18],

    // Key Charms & Skills at exact shrines/NPCs
    'vengeful-spirit': [46, 37],
    'howling-wraiths': [21, 45],
    'desolate-dive': [61, 59],
    'descending-dark': [76, 30],
    'shade-soul': [64, 57],
    'abyss-shriek': [52, 95],
    'shade-cloak': [60, 95],
    'void-heart': [56, 96],
    'lifeblood-core': [58, 93.5],
    'ismas-tear': [72, 75],
    'shape-of-unn': [6, 40],
    'great-slash': [16, 39],
    'dash-slash': [94, 66],
    'cyclone-slash': [18, 22],
    'monarch-wings': [59, 90],
    'kingsoul': [69, 92],
    'crystal-heart': [71, 24],
    'mantis-claw': [41, 71],
    'mothwing-cloak': [29, 38],
    'dream-nail': [74, 35],
    'awoken-dream-nail': [84, 33],
    'dream-gate': [78, 38],
    'shaman-stone': [56, 40],
    'mark-of-pride': [40, 74],
    'quick-slash': [91, 69],
    'hiveblood': [87, 80],
    'weaversong': [9, 77],
    'sharp-shadow': [29, 82],
    'fury-of-the-fallen': [26, 20],
    'spell-twister': [55, 55],
    'soul-eater': [77, 44],
    'grubsong': [39, 31],
    'grubberflys-elegy': [41, 31],
  };

  function generateMapPins(hkData) {
    if (!hkData) return [];
    var regionById = {};
    for (var r = 0; r < MAP_REGIONS.length; r++) regionById[MAP_REGIONS[r].id] = MAP_REGIONS[r];

    var rawList = [];
    var addItems = function (list, kind) {
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        rawList.push({
          id: item.id,
          name: item.name,
          kind: kind,
          regionId: item.areaId || 'dirtmouth',
          tier: item.tier || item.skillType || item.charmType || '',
          subArea: item.subArea || null,
          hp: item.hp || null,
          notchCost: typeof item.notchCost === 'number' ? item.notchCost : null,
          soulCost: typeof item.soulCost === 'number' ? item.soulCost : null,
          image: item.image || null,
        });
      }
    };

    addItems(hkData.bosses || [], 'boss');
    addItems(hkData.charms || [], 'charm');
    addItems(hkData.skills || [], 'skill');

    // Group items needing auto placement per region
    var autoByRegion = {};
    for (var i = 0; i < rawList.length; i++) {
      var p = rawList[i];
      if (EXACT_PIN_COORDS[p.id]) {
        p.x = EXACT_PIN_COORDS[p.id][0];
        p.y = EXACT_PIN_COORDS[p.id][1];
      } else {
        if (!autoByRegion[p.regionId]) autoByRegion[p.regionId] = [];
        autoByRegion[p.regionId].push(p);
      }
    }

    Object.keys(autoByRegion).forEach(function (rid) {
      var list = autoByRegion[rid];
      var reg = regionById[rid] || { x1: 40, y1: 35, x2: 55, y2: 45 };
      var count = list.length;
      var w = reg.x2 - reg.x1;
      var h = reg.y2 - reg.y1;
      var cols = Math.max(1, Math.ceil(Math.sqrt(count * (w / Math.max(4, h)))));
      if (count <= 2) cols = count;
      var rows = Math.ceil(count / cols);
      for (var idx = 0; idx < count; idx++) {
        var col = idx % cols;
        var row = Math.floor(idx / cols);
        var x = cols === 1 ? (reg.x1 + reg.x2) / 2 : reg.x1 + (col + 0.5) * (w / cols);
        var y = rows === 1 ? (reg.y1 + reg.y2) / 2 : reg.y1 + (row + 0.5) * (h / rows);
        list[idx].x = Math.round(x * 10) / 10;
        list[idx].y = Math.round(y * 10) / 10;
      }
    });

    return rawList;
  }

  global.APP_DATA = {
    otherWorlds: OTHER_WORLDS,
    stages: STAGES,
    bossGuides: BOSS_GUIDES,
    tagTactics: TAG_TACTICS,
    synergies: SYNERGIES,
    mapRegions: MAP_REGIONS,
    mapPins: generateMapPins(global.HK_DATA),
  };
})(window);
