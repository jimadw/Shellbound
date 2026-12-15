/* Pre-bundled offline Hollow Knight dataset (window.HK_DATA) */
(function (global) {
  'use strict';
  global.HK_DATA = {
  "meta": {
    "source": "HallownestAPI (v1) + Curated Hollow Knight Compendium",
    "generatedAt": "2026-12-15",
    "counts": {
      "areas": 16,
      "bosses": 46,
      "charms": 42,
      "skills": 18
    },
    "mapImage": "./assets/hallownest-map.jpg"
  },
  "areas": [
    {
      "id": "dirtmouth",
      "name": "Dirtmouth",
      "tier": "Surface"
    },
    {
      "id": "howling-cliffs",
      "name": "Howling Cliffs",
      "tier": "Surface"
    },
    {
      "id": "crystal-peak",
      "name": "Crystal Peak",
      "tier": "Upper Caverns"
    },
    {
      "id": "greenpath",
      "name": "Greenpath",
      "tier": "Upper Caverns"
    },
    {
      "id": "forgotten-crossroads",
      "name": "Forgotten Crossroads",
      "tier": "Upper Caverns"
    },
    {
      "id": "resting-grounds",
      "name": "Resting Grounds",
      "tier": "Upper Caverns"
    },
    {
      "id": "fog-canyon",
      "name": "Fog Canyon",
      "tier": "Heart of Hallownest"
    },
    {
      "id": "queens-gardens",
      "name": "Queen's Gardens",
      "tier": "Heart of Hallownest"
    },
    {
      "id": "fungal-wastes",
      "name": "Fungal Wastes",
      "tier": "Heart of Hallownest"
    },
    {
      "id": "city-of-tears",
      "name": "City of Tears",
      "tier": "Heart of Hallownest"
    },
    {
      "id": "kingdoms-edge",
      "name": "Kingdom's Edge",
      "tier": "Heart of Hallownest"
    },
    {
      "id": "deepnest",
      "name": "Deepnest",
      "tier": "Sunken Depths"
    },
    {
      "id": "royal-waterways",
      "name": "Royal Waterways",
      "tier": "Sunken Depths"
    },
    {
      "id": "ancient-basin",
      "name": "Ancient Basin",
      "tier": "Sunken Depths"
    },
    {
      "id": "the-abyss",
      "name": "The Abyss",
      "tier": "The Void"
    },
    {
      "id": "godhome",
      "name": "Godhome & Dream Realm",
      "tier": "Dream Strata"
    }
  ],
  "bosses": [
    {
      "id": "absolute-radiance",
      "name": "Absolute Radiance",
      "category": "boss",
      "areaId": "godhome",
      "areaName": "Godhome & Dream Realm",
      "subArea": "Godhome",
      "hp": 2200,
      "optional": true,
      "tier": "Godhome",
      "tags": [
        "aerial",
        "teleporter",
        "projectile-heavy",
        "hazard-arena",
        "heavy-hitter",
        "fast"
      ],
      "summary": "The hardest fight in Hollow Knight. The Radiance at full power, locked behind the Pantheon of Hallownest. Pure rhythm and pattern memorisation.",
      "loreQuote": "Ascended pinnacle of the Pantheon of Hallownest—merciless overlapping light walls, sword rain, and the final climb.",
      "loreSource": "Godseeker",
      "rewards": [
        "Embrace the Void ending"
      ],
      "attacks": [
        "Tracking sword orbit",
        "Spike floor",
        "Light spear waves",
        "Sun beam"
      ],
      "image": "./assets/bosses/absolute-radiance.webp"
    },
    {
      "id": "broken-vessel",
      "name": "Broken Vessel",
      "category": "boss",
      "areaId": "ancient-basin",
      "areaName": "Ancient Basin",
      "subArea": null,
      "hp": 525,
      "optional": false,
      "tier": "Story",
      "tags": [
        "fast",
        "aerial",
        "spawns-adds"
      ],
      "summary": "A failed sibling of the Knight, animated by the Infection. Awkward and lurching, with telegraphed slams and a final burst phase. Rewards the double jump.",
      "loreQuote": "Shattered corpse of a sibling vessel, puppeteered by swollen orange Lightseeds into erratic lunges and slams.",
      "loreSource": "The Hunter",
      "rewards": [
        "Monarch Wings"
      ],
      "attacks": [
        "Slam",
        "Infection burst",
        "Triple jump"
      ],
      "image": "./assets/bosses/broken-vessel.webp"
    },
    {
      "id": "brooding-mawlek",
      "name": "Brooding Mawlek",
      "category": "boss",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "hp": 300,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "heavy-hitter",
        "projectile-heavy",
        "ground-control"
      ],
      "summary": "A hidden mawlek matron lurking beneath the Forgotten Crossroads. Slow but heavy-hitting. Easy to bait into ceiling attacks if you stay near the walls.",
      "loreQuote": "Ferocious but lonely beast. Can you imagine living buried in dark stone with nothing to hear except your own shrieks?",
      "loreSource": "The Hunter",
      "rewards": [
        "Mask Shard"
      ],
      "attacks": [
        "Acid spit",
        "Pounce",
        "Triple infection spray"
      ],
      "image": "./assets/bosses/brooding-mawlek.webp"
    },
    {
      "id": "brothers-oro-and-mato",
      "name": "Brothers Oro & Mato",
      "category": "boss",
      "areaId": "godhome",
      "areaName": "Godhome & Dream Realm",
      "subArea": "Godhome",
      "hp": 1500,
      "optional": true,
      "tier": "Godhome",
      "tags": [
        "fast",
        "heavy-hitter",
        "ground-control"
      ],
      "summary": "Godhome reunion of the estranged nail masters Oro and Mato, fighting as a duo. Their attacks alternate and overlap, forcing the player to track two threats at once.",
      "loreQuote": "Nailmasters Oro and Mato spar side by side in Godhome, chaining Cyclone and Dash Slashes from opposite sides.",
      "loreSource": "Godseeker",
      "rewards": [],
      "attacks": [
        "Synchronised dash slash",
        "Brother pillar",
        "Cross slash"
      ],
      "image": "./assets/bosses/brothers-oro-and-mato.webp"
    },
    {
      "id": "crystal-guardian",
      "name": "Crystal Guardian",
      "category": "boss",
      "areaId": "crystal-peak",
      "areaName": "Crystal Peak",
      "subArea": null,
      "hp": 280,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "projectile-heavy",
        "hazard-arena"
      ],
      "summary": "A miner mutated by the crystal vein in Crystal Peak. Mostly stationary and built around dodging a long charged beam attack.",
      "loreQuote": "Large miner of the Peak, swallowed and reshaped by growing crystals that focus light into searing crimson beams.",
      "loreSource": "The Hunter",
      "rewards": [
        "Access to a Mask Shard nearby"
      ],
      "attacks": [
        "Crystal beam",
        "Hop"
      ],
      "image": "./assets/bosses/crystal-guardian.webp"
    },
    {
      "id": "dung-defender",
      "name": "Dung Defender",
      "category": "boss",
      "areaId": "royal-waterways",
      "areaName": "Royal Waterways",
      "subArea": null,
      "hp": 700,
      "optional": false,
      "tier": "Story",
      "tags": [
        "ground-control",
        "projectile-heavy"
      ],
      "summary": "The cheerful guardian of the Royal Waterways. Burrows through dung and pops up beneath the player, making vertical awareness critical.",
      "loreQuote": "Skilled combatant living in the heart of the Waterways. Once one of the Five Great Knights, he still defends his post with joy.",
      "loreSource": "The Hunter",
      "rewards": [
        "Defender's Crest charm",
        "Access to the Junk Pit"
      ],
      "attacks": [
        "Dung ball throw",
        "Underground dive",
        "Spike emerge"
      ],
      "image": "./assets/bosses/dung-defender.webp"
    },
    {
      "id": "elder-hu",
      "name": "Elder Hu",
      "category": "boss",
      "areaId": "resting-grounds",
      "areaName": "Resting Grounds",
      "subArea": null,
      "hp": 350,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "aerial",
        "teleporter",
        "projectile-heavy",
        "dream-boss"
      ],
      "summary": "A teacher-turned-Dream-Warrior in the Resting Grounds. Predictable dash-and-slam patterns; the difficulty is keeping a steady rhythm.",
      "loreQuote": "A traveling sage consumed by fear of the Infection, raining golden ring barriers from above.",
      "loreSource": "Warrior Dream",
      "rewards": [
        "Essence (100)"
      ],
      "attacks": [
        "Nail dash",
        "Tremor"
      ],
      "image": "./assets/bosses/elder-hu.webp"
    },
    {
      "id": "enraged-guardian",
      "name": "Enraged Guardian",
      "category": "boss",
      "areaId": "crystal-peak",
      "areaName": "Crystal Peak",
      "subArea": null,
      "hp": 450,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "projectile-heavy",
        "fast",
        "hazard-arena"
      ],
      "summary": "A more aggressive return of the Crystal Guardian after collecting the Crystal Heart. Adds vertical movement and a faster, longer beam pattern.",
      "loreQuote": "Awakened atop the Peak's crown, dealing double damage with relentless laser salvos and skyward crystal beams.",
      "loreSource": "The Hunter",
      "rewards": [],
      "attacks": [
        "Triple beam",
        "Long hop",
        "Crystal burst"
      ],
      "image": "./assets/bosses/enraged-guardian.webp"
    },
    {
      "id": "failed-champion",
      "name": "Failed Champion",
      "category": "boss",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "hp": 1100,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "heavy-hitter",
        "fast",
        "dream-boss",
        "ground-control"
      ],
      "summary": "Dream Nail variant of the False Knight. Same moveset, much higher HP and reaction speed. Found via the False Knight's corpse.",
      "loreQuote": "Even in slumber, the maggot clings to the dream of unmatched might, swinging his massive mace with blinding fury.",
      "loreSource": "Dream Essence",
      "rewards": [
        "Essence (300)"
      ],
      "attacks": [
        "Mace swing (faster)",
        "Ground slam (debris)",
        "Triple jump charge"
      ],
      "image": "./assets/bosses/failed-champion.webp"
    },
    {
      "id": "false-knight",
      "name": "False Knight",
      "category": "boss",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "hp": 300,
      "optional": false,
      "tier": "Story",
      "tags": [
        "heavy-hitter",
        "ground-control"
      ],
      "summary": "First major boss of Hollow Knight. Guards the way deeper into the Forgotten Crossroads. Has an armoured phase and a vulnerable maggot phase.",
      "loreQuote": "A maggot driven mad by a strange force, inhabiting a stolen shell of gleaming iron. Weak creatures love to steal the strength of others.",
      "loreSource": "The Hunter",
      "rewards": [
        "City Crest"
      ],
      "attacks": [
        "Mace swing",
        "Ground slam",
        "Charge jump"
      ],
      "image": "./assets/bosses/false-knight.webp"
    },
    {
      "id": "flukemarm",
      "name": "Flukemarm",
      "category": "boss",
      "areaId": "royal-waterways",
      "areaName": "Royal Waterways",
      "subArea": null,
      "hp": 250,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "spawns-adds",
        "aerial"
      ],
      "summary": "A massive, immobile fluke that births swarms of smaller flukes. The fight is entirely about clearing adds while landing hits on the matriarch.",
      "loreQuote": "Alluring god of motherhood lurking in the dark pipes, birthing an endless swarm of ravenous Flukefeys.",
      "loreSource": "The Hunter",
      "rewards": [
        "Flukenest charm"
      ],
      "attacks": [
        "Spawn flukes"
      ],
      "image": "./assets/bosses/flukemarm.webp"
    },
    {
      "id": "galien",
      "name": "Galien",
      "category": "boss",
      "areaId": "deepnest",
      "areaName": "Deepnest",
      "subArea": null,
      "hp": 500,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "aerial",
        "projectile-heavy",
        "dream-boss"
      ],
      "summary": "A spectral reaper in a Deepnest graveyard. The signature attack is a massive scythe that loops back, forcing the player to track its path while dodging.",
      "loreQuote": "A fallen knight's spirit wandering Deepnest, hurling a spinning phantom scythe that rebounds relentlessly.",
      "loreSource": "Warrior Dream",
      "rewards": [
        "Essence (200)"
      ],
      "attacks": [
        "Giant scythe",
        "Mini scythe ring"
      ],
      "image": "./assets/bosses/galien.webp"
    },
    {
      "id": "god-tamer",
      "name": "God Tamer",
      "category": "boss",
      "areaId": "kingdoms-edge",
      "areaName": "Kingdom's Edge",
      "subArea": "Colosseum of Fools",
      "hp": 700,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "heavy-hitter",
        "ground-control",
        "projectile-heavy"
      ],
      "summary": "Final fight of the Trial of the Fool. A duo: a robed Tamer and a giant rolling beast. The beast is the real threat; the Tamer is fragile if isolated.",
      "loreQuote": "Champion of the Trial of the Fool, fighting alongside a towering armored beast that spits pools of corrosive orange.",
      "loreSource": "The Hunter",
      "rewards": [
        "Charm Notch",
        "King's Brand path (lore)"
      ],
      "attacks": [
        "Tamer cane swipe",
        "Rolling beast",
        "Beast pounce"
      ],
      "image": "./assets/bosses/god-tamer.webp"
    },
    {
      "id": "gorb",
      "name": "Gorb",
      "category": "boss",
      "areaId": "howling-cliffs",
      "areaName": "Howling Cliffs",
      "subArea": null,
      "hp": 350,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "aerial",
        "projectile-heavy",
        "dream-boss"
      ],
      "summary": "A floating, self-styled deity from the Howling Cliffs. The easiest of the seven Dream Warriors. Stays stationary while telegraphing geometric attack patterns.",
      "loreQuote": "Ascend! Ascend with Gorb! Fires concentric rings of mind-spears while drifting gracefully over the cliffs.",
      "loreSource": "Warrior Dream",
      "rewards": [
        "Essence (100)"
      ],
      "attacks": [
        "Geometric ring",
        "Targeted spear"
      ],
      "image": "./assets/bosses/gorb.webp"
    },
    {
      "id": "great-nailsage-sly",
      "name": "Great Nailsage Sly",
      "category": "boss",
      "areaId": "godhome",
      "areaName": "Godhome & Dream Realm",
      "subArea": "Godhome",
      "hp": 1100,
      "optional": true,
      "tier": "Godhome",
      "tags": [
        "fast",
        "aerial",
        "heavy-hitter"
      ],
      "summary": "Godhome ascension of the old nail master Sly. Uses every nail art from the player's kit against them, with a second phase that drops his cloak for max aggression.",
      "loreQuote": "Dimunitive master of all Nail Arts, wielding an oversized blade with blinding spinning momentum.",
      "loreSource": "Godseeker",
      "rewards": [],
      "attacks": [
        "Cyclone Slash",
        "Great Slash",
        "Dash Slash",
        "Aerial pogo"
      ],
      "image": "./assets/bosses/great-nailsage-sly.webp"
    },
    {
      "id": "grey-prince-zote",
      "name": "Grey Prince Zote",
      "category": "boss",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "hp": 1200,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "heavy-hitter",
        "fast",
        "spawns-adds",
        "dream-boss",
        "ground-control"
      ],
      "summary": "Bretta's dream version of Zote, the love of her life rendered as an unstoppable champion. Reachable via Bretta's house in Dirtmouth after the Colosseum.",
      "loreQuote": "Bretta's idealized idol given nightmare life—clumsy, unpredictable, and deceptively lethal as Zotelings crowd the floor.",
      "loreSource": "Bretta's Idol",
      "rewards": [
        "Essence (300, scales with repeats)"
      ],
      "attacks": [
        "Body slam",
        "Pillar drop",
        "Zoteling rain"
      ],
      "image": "./assets/bosses/grey-prince-zote.webp"
    },
    {
      "id": "gruz-mother",
      "name": "Gruz Mother",
      "category": "boss",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "hp": 90,
      "optional": false,
      "tier": "Story",
      "tags": [
        "aerial",
        "spawns-adds"
      ],
      "summary": "An overgrown Gruzzer that hovers and dive-bombs the player. Spawns a swarm of smaller Gruzzers on defeat. Often the player's first proper boss.",
      "loreQuote": "Sluggishly patrols the crossroads in search of food. When enraged or cornered, she throws her swollen body wildly against the stone.",
      "loreSource": "The Hunter",
      "rewards": [],
      "attacks": [
        "Charge",
        "Pregnancy burst"
      ],
      "image": "./assets/bosses/gruz-mother.webp"
    },
    {
      "id": "hive-knight",
      "name": "Hive Knight",
      "category": "boss",
      "areaId": "kingdoms-edge",
      "areaName": "Kingdom's Edge",
      "subArea": "The Hive (Kingdom's Edge)",
      "hp": 800,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "fast",
        "teleporter",
        "spawns-adds",
        "hazard-arena"
      ],
      "summary": "Added by the Hidden Dreams content update. Fast and aggressive with stab-tracking attacks. Rewards the Hiveblood charm.",
      "loreQuote": "Fiercest protector of the Hive, fiercely loyal to Queen Vespa even long after the silent decay of his home.",
      "loreSource": "The Hunter",
      "rewards": [
        "Hiveblood charm"
      ],
      "attacks": [
        "Stinger dash",
        "Bee summon",
        "Aerial dive",
        "Stab tracking"
      ],
      "image": "./assets/bosses/hive-knight.webp"
    },
    {
      "id": "hornet-protector",
      "name": "Hornet Protector",
      "category": "boss",
      "areaId": "greenpath",
      "areaName": "Greenpath",
      "subArea": null,
      "hp": 225,
      "optional": false,
      "tier": "Story",
      "tags": [
        "fast",
        "aerial",
        "ground-control"
      ],
      "summary": "The first encounter with Hornet, fought at the heart of Greenpath. A fast, aggressive duel that introduces dash and needle-throw patterns.",
      "loreQuote": "Skilled protector of Hallownest's ruins. Wields a needle and thread with deadly grace—she will not hesitate to cull the weak.",
      "loreSource": "The Hunter",
      "rewards": [
        "Mothwing Cloak progression (story)"
      ],
      "attacks": [
        "Needle throw",
        "Dash",
        "Sphere of silk"
      ],
      "image": "./assets/bosses/hornet-protector.webp"
    },
    {
      "id": "hornet-sentinel",
      "name": "Hornet Sentinel",
      "category": "boss",
      "areaId": "kingdoms-edge",
      "areaName": "Kingdom's Edge",
      "subArea": null,
      "hp": 700,
      "optional": false,
      "tier": "Story",
      "tags": [
        "fast",
        "aerial",
        "hazard-arena"
      ],
      "summary": "The second, much harder Hornet duel. Adds aerial dives and a new silk-barb attack on top of the Greenpath moveset. Granting passage to the Abyss.",
      "loreQuote": "She tests the Knight amidst the falling ash of Kingdom's Edge, weaving barbed traps across the arena to punish careless dashes.",
      "loreSource": "Hornet, Sentinel",
      "rewards": [
        "King's Brand"
      ],
      "attacks": [
        "Needle throw",
        "Triple dash",
        "Silk barb storm",
        "Aerial dive"
      ],
      "image": "./assets/bosses/hornet-sentinel.webp"
    },
    {
      "id": "lost-kin",
      "name": "Lost Kin",
      "category": "boss",
      "areaId": "ancient-basin",
      "areaName": "Ancient Basin",
      "subArea": null,
      "hp": 1200,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "fast",
        "aerial",
        "spawns-adds",
        "dream-boss"
      ],
      "summary": "Dream Nail variant of the Broken Vessel. Much faster pattern with constant balloon spawns. One of the highest essence rewards in the game.",
      "loreQuote": "Its dream-echo moves with ferocious speed while Infection balloons drift incessantly to interrupt every attempt to heal.",
      "loreSource": "Dream Essence",
      "rewards": [
        "Essence (400)"
      ],
      "attacks": [
        "Spawn Balloons",
        "Slam",
        "Aerial divebomb"
      ],
      "image": "./assets/bosses/lost-kin.webp"
    },
    {
      "id": "mantis-lords",
      "name": "Mantis Lords",
      "category": "boss",
      "areaId": "fungal-wastes",
      "areaName": "Fungal Wastes",
      "subArea": null,
      "hp": 530,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "fast",
        "ground-control",
        "aerial"
      ],
      "summary": "An optional but iconic fight. Defeating them earns the respect of the Mantis Tribe and unlocks passage deeper into Hallownest.",
      "loreQuote": "Leaders of the Mantis tribe and its finest warriors. They bear thin nail-lances and strike with disciplined, rhythmic precision.",
      "loreSource": "The Hunter",
      "rewards": [
        "Mantis Claw access (story) — unlocks Deepnest entrance"
      ],
      "attacks": [
        "Dash slash",
        "Pogo throw",
        "Counter pose"
      ],
      "image": "./assets/bosses/mantis-lords.webp"
    },
    {
      "id": "markoth",
      "name": "Markoth",
      "category": "boss",
      "areaId": "kingdoms-edge",
      "areaName": "Kingdom's Edge",
      "subArea": null,
      "hp": 500,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "aerial",
        "projectile-heavy",
        "hazard-arena",
        "dream-boss"
      ],
      "summary": "Often considered the hardest Dream Warrior. Found at the top of Kingdom's Edge. Combines vertical platforming, spike rain, and an orbiting shield that blocks attacks.",
      "loreQuote": "Forgotten moth warrior armed with twin dreamshields and conjured nails that materialize from thin air.",
      "loreSource": "Warrior Dream",
      "rewards": [
        "Essence (250)"
      ],
      "attacks": [
        "Spinning nail",
        "Spike rain",
        "Orbiting shield"
      ],
      "image": "./assets/bosses/markoth.webp"
    },
    {
      "id": "marmu",
      "name": "Marmu",
      "category": "boss",
      "areaId": "queens-gardens",
      "areaName": "Queen's Gardens",
      "subArea": null,
      "hp": 350,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "aerial",
        "fast",
        "dream-boss"
      ],
      "summary": "A small Dream Warrior in Queen's Gardens. Bouncing curl pattern is predictable but the arena is cramped, so positioning matters more than reflexes.",
      "loreQuote": "Playful guardian of the Queen's Gardens who curls into a bouncing ball, ricocheting around the arena with rising speed.",
      "loreSource": "Warrior Dream",
      "rewards": [
        "Essence (150)"
      ],
      "attacks": [
        "Curl bounce",
        "Flutter"
      ],
      "image": "./assets/bosses/marmu.webp"
    },
    {
      "id": "massive-moss-charger",
      "name": "Massive Moss Charger",
      "category": "boss",
      "areaId": "greenpath",
      "areaName": "Greenpath",
      "subArea": null,
      "hp": 110,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "ground-control",
        "fast"
      ],
      "summary": "A hidden Moss Charger of enormous size buried in Greenpath's overgrowth. Stays underground until provoked and only emerges to charge in a straight line.",
      "loreQuote": "A timid family of creatures that band together beneath thick moss, mimicking a fearsome giant to frighten predators.",
      "loreSource": "The Hunter",
      "rewards": [
        "Mask Shard"
      ],
      "attacks": [
        "Burrow charge"
      ],
      "image": "./assets/bosses/massive-moss-charger.webp"
    },
    {
      "id": "nightmare-king-grimm",
      "name": "Nightmare King Grimm",
      "category": "boss",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": "Howling Cliffs",
      "hp": 1500,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "fast",
        "heavy-hitter",
        "teleporter",
        "projectile-heavy",
        "dream-boss"
      ],
      "summary": "Final boss of the Grimm Troupe DLC. A faster, deadlier echo of the Troupe Master with new crow-dive and balloon phases. Considered one of the hardest fights in the game.",
      "loreQuote": "The Nightmare Heart's crimson avatar. Every mistake costs two Masks, yet every attack follows a razor-sharp rhythm.",
      "loreSource": "Nightmare Heart",
      "rewards": [
        "Hunter's Journal entry",
        "Carefree Melody charm (via Banishment instead)"
      ],
      "attacks": [
        "Fire pillar barrage",
        "Cape dash (faster)",
        "Crow dive",
        "Death balloon"
      ],
      "image": "./assets/bosses/nightmare-king-grimm.webp"
    },
    {
      "id": "no-eyes",
      "name": "No Eyes",
      "category": "boss",
      "areaId": "greenpath",
      "areaName": "Greenpath",
      "subArea": null,
      "hp": 500,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "aerial",
        "teleporter",
        "projectile-heavy",
        "dream-boss",
        "hazard-arena"
      ],
      "summary": "A blinded, grieving Dream Warrior at the Stone Sanctuary in Greenpath. Stationary, but the swarms of spirits fill the arena quickly.",
      "loreQuote": "Her hollow lullaby drifts through the Stone Sanctuary as ghostly apparitions drift across dark platforms.",
      "loreSource": "Warrior Dream",
      "rewards": [
        "Essence (200)"
      ],
      "attacks": [
        "Wailing scream",
        "Spirit swarm"
      ],
      "image": "./assets/bosses/no-eyes.webp"
    },
    {
      "id": "nosk",
      "name": "Nosk",
      "category": "boss",
      "areaId": "deepnest",
      "areaName": "Deepnest",
      "subArea": null,
      "hp": 680,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "fast",
        "ground-control",
        "hazard-arena"
      ],
      "summary": "A horrifying shape-shifter that imitates the Knight to lure the player into a trap in Deepnest. Mostly mobile, with attacks that punish careless movement.",
      "loreQuote": "Mimics the faces of lost memories to lure prey deep into Deepnest, then twists into a screeching arachnid.",
      "loreSource": "The Hunter",
      "rewards": [
        "Hunter's Journal entry"
      ],
      "attacks": [
        "Ceiling drop",
        "Charge",
        "Spawn doppelgängers"
      ],
      "image": "./assets/bosses/nosk.webp"
    },
    {
      "id": "paintmaster-sheo",
      "name": "Paintmaster Sheo",
      "category": "boss",
      "areaId": "godhome",
      "areaName": "Godhome & Dream Realm",
      "subArea": "Godhome",
      "hp": 950,
      "optional": true,
      "tier": "Godhome",
      "tags": [
        "fast",
        "projectile-heavy",
        "ground-control"
      ],
      "summary": "Godhome ascension of the painter Sheo. Sweeping brush attacks coat the arena in paint that becomes part of the hitbox. Slow telegraphs, heavy damage.",
      "loreQuote": "Former Nailmaster turned gentle artist, painting sweeping color-coded arcs of paint across the Pantheon stage.",
      "loreSource": "Godseeker",
      "rewards": [],
      "attacks": [
        "Brush sweep",
        "Paint blob",
        "Dual brush dash"
      ],
      "image": "./assets/bosses/paintmaster-sheo.webp"
    },
    {
      "id": "pure-vessel",
      "name": "Pure Vessel",
      "category": "boss",
      "areaId": "godhome",
      "areaName": "Godhome & Dream Realm",
      "subArea": "Godhome",
      "hp": 1600,
      "optional": true,
      "tier": "Godhome",
      "tags": [
        "fast",
        "heavy-hitter",
        "teleporter",
        "projectile-heavy"
      ],
      "summary": "The Hollow Knight as it was meant to be: silent, perfect, unbroken. The fifth Pantheon's final fight. Tighter timings and no infection animations to telegraph attacks.",
      "loreQuote": "The Hollow Knight in prime, unblemished form. Swift void-tentacles, soul daggers, and triple-slashes demand surgical timing.",
      "loreSource": "Godseeker",
      "rewards": [
        "Path to Absolute Radiance"
      ],
      "attacks": [
        "Triple slash",
        "Void tendrils",
        "Soul orbs",
        "Focused descend"
      ],
      "image": "./assets/bosses/pure-vessel.webp"
    },
    {
      "id": "sisters-of-battle",
      "name": "Sisters of Battle",
      "category": "boss",
      "areaId": "godhome",
      "areaName": "Godhome & Dream Realm",
      "subArea": "Godhome",
      "hp": 2250,
      "optional": true,
      "tier": "Godhome",
      "tags": [
        "fast",
        "ground-control",
        "aerial"
      ],
      "summary": "The Godhome ascended form of the Mantis Lords. All three sisters attack at once with no pacing breaks, with new dive patterns layered on top of the base fight.",
      "loreQuote": "All three Mantis Lords descend at once in Hallownest's Pantheon, turning the arena into a breathless choreography of blades.",
      "loreSource": "Godseeker",
      "rewards": [],
      "attacks": [
        "Dash slash",
        "Pogo throw",
        "Triple counter pose"
      ],
      "image": "./assets/bosses/sisters-of-battle.webp"
    },
    {
      "id": "soul-master",
      "name": "Soul Master",
      "category": "boss",
      "areaId": "city-of-tears",
      "areaName": "City of Tears",
      "subArea": null,
      "hp": 385,
      "optional": false,
      "tier": "Story",
      "tags": [
        "aerial",
        "teleporter",
        "projectile-heavy"
      ],
      "summary": "Head of the Soul Sanctum. A two-phase fight that rewards the Desolate Dive spell. Once finished, his soul lingers and can be challenged again as Soul Tyrant.",
      "loreQuote": "Head of the Soul Sanctum. Hoarded Soul in desperate pursuit of immortality, twisting his swollen body into an airborne conduit.",
      "loreSource": "The Hunter",
      "rewards": [
        "Desolate Dive spell"
      ],
      "attacks": [
        "Soul orbs",
        "Soul slam",
        "Teleport"
      ],
      "image": "./assets/bosses/soul-master.webp"
    },
    {
      "id": "soul-tyrant",
      "name": "Soul Tyrant",
      "category": "boss",
      "areaId": "city-of-tears",
      "areaName": "City of Tears",
      "subArea": null,
      "hp": 1250,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "aerial",
        "teleporter",
        "fast",
        "projectile-heavy",
        "dream-boss"
      ],
      "summary": "Dream variant of the Soul Master, fought in the same arena. Both phases are faster and orb patterns are denser.",
      "loreQuote": "In his lingering dream, the Master's obsession burns faster and fiercer, chaining fake-out dives with six-orb cyclones.",
      "loreSource": "Dream Essence",
      "rewards": [
        "Essence (400)"
      ],
      "attacks": [
        "Soul orbs (denser)",
        "Soul slam (faster)",
        "Teleport pursuit"
      ],
      "image": "./assets/bosses/soul-tyrant.webp"
    },
    {
      "id": "soul-warrior",
      "name": "Soul Warrior",
      "category": "boss",
      "areaId": "city-of-tears",
      "areaName": "City of Tears",
      "subArea": null,
      "hp": 180,
      "optional": false,
      "tier": "Optional",
      "tags": [
        "fast",
        "teleporter",
        "projectile-heavy"
      ],
      "summary": "An apprentice of the Soul Sanctum guarding the path to the Soul Master. Telegraphed but fast, and the first introduction to soul-based attacks.",
      "loreQuote": "Learned bug wielding a refined pinblade and basic Soul blasts in defense of the Sanctum's forbidden research.",
      "loreSource": "The Hunter",
      "rewards": [],
      "attacks": [
        "Dash slash",
        "Soul orb",
        "Teleport strike"
      ],
      "image": "./assets/bosses/soul-warrior.webp"
    },
    {
      "id": "collector",
      "name": "The Collector",
      "category": "boss",
      "areaId": "city-of-tears",
      "areaName": "City of Tears",
      "subArea": null,
      "hp": 750,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "spawns-adds",
        "fast",
        "aerial"
      ],
      "summary": "A strange, grinning collector hoarding jars filled with Hallownest's creatures. Found at the top of the Tower of Love. Beating him gives you the Collector's Map.",
      "loreQuote": "Dark void figure locked in the Tower of Love, laughing maniacally as it drops glass jars teeming with trapped foes.",
      "loreSource": "The Hunter",
      "rewards": [
        "Collector's Map",
        "Access to all Grub locations"
      ],
      "attacks": [
        "Jar drop",
        "Long jump",
        "Crawl"
      ],
      "image": "./assets/bosses/collector.webp"
    },
    {
      "id": "the-hollow-knight",
      "name": "The Hollow Knight",
      "category": "boss",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": "Black Egg Temple",
      "hp": 1250,
      "optional": false,
      "tier": "Story",
      "tags": [
        "fast",
        "heavy-hitter",
        "teleporter",
        "projectile-heavy"
      ],
      "summary": "The default final boss. Slow telegraphs, three escalating phases, and an emotional gut-punch as the Vessel begins striking itself to release the Infection.",
      "loreQuote": "Chosen vessel who bore the Radiance's light within the Black Egg, fighting through broken armor and self-inflicted wounds.",
      "loreSource": "The Hunter",
      "rewards": [
        "Sealed Siblings ending (without Hornet)",
        "Path to The Radiance (with Awoken Dream Nail)"
      ],
      "attacks": [
        "Nail slash",
        "Lunge",
        "Infection blob",
        "Self-impale burst"
      ],
      "image": "./assets/bosses/the-hollow-knight.webp"
    },
    {
      "id": "the-radiance",
      "name": "The Radiance",
      "category": "boss",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": "Black Egg Temple",
      "hp": 1700,
      "optional": true,
      "tier": "Story",
      "tags": [
        "aerial",
        "teleporter",
        "projectile-heavy",
        "hazard-arena",
        "heavy-hitter"
      ],
      "summary": "The true final boss, reached via the Awoken Dream Nail inside the Hollow Knight fight. Long, vertical, and brutal — Hornet's binding shows up mid-fight.",
      "loreQuote": "The ancient blinding Light forgotten by Hallownest. Every strike deals two Masks as blades, beams, and void ascend.",
      "loreSource": "The Seer",
      "rewards": [
        "Dream No More ending"
      ],
      "attacks": [
        "Spike floor",
        "Light spear barrage",
        "Sword orbit",
        "Radiant beam"
      ],
      "image": "./assets/bosses/the-radiance.webp"
    },
    {
      "id": "traitor-lord",
      "name": "Traitor Lord",
      "category": "boss",
      "areaId": "queens-gardens",
      "areaName": "Queen's Gardens",
      "subArea": null,
      "hp": 800,
      "optional": false,
      "tier": "Story",
      "tags": [
        "heavy-hitter",
        "fast",
        "ground-control"
      ],
      "summary": "Leader of the Mantis Traitors who broke with the Mantis Tribe. Huge hitbox, slow telegraphs, but enormous damage. Pogoing the slam is the cleanest tell.",
      "loreQuote": "Outcast sibling of the Mantis Lords who willingly embraced the Infection for brute strength, dealing double mask damage.",
      "loreSource": "The Hunter",
      "rewards": [
        "Access to White Lady (story)"
      ],
      "attacks": [
        "Wide slash",
        "Pogo-able overhead slam",
        "Charge"
      ],
      "image": "./assets/bosses/traitor-lord.webp"
    },
    {
      "id": "troupe-master-grimm",
      "name": "Troupe Master Grimm",
      "category": "boss",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "hp": 1000,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "fast",
        "teleporter",
        "projectile-heavy",
        "aerial"
      ],
      "summary": "Centrepiece of the Grimm Troupe DLC. A theatrical, fire-heavy fight with sweeping cape dashes and pillar patterns. First step toward Nightmare King Grimm.",
      "loreQuote": "Master of the Grimm Troupe. Expects a formal bow before unleashing scarlet fireballs, dives, and cloak spikes.",
      "loreSource": "Grimm Troupe",
      "rewards": [
        "Grimmchild upgrade (Banishment path)"
      ],
      "attacks": [
        "Fire pillar",
        "Cape dash",
        "Fire bats",
        "Uppercut burst"
      ],
      "image": "./assets/bosses/troupe-master-grimm.webp"
    },
    {
      "id": "uumuu",
      "name": "Uumuu",
      "category": "boss",
      "areaId": "fog-canyon",
      "areaName": "Fog Canyon",
      "subArea": null,
      "hp": 300,
      "optional": false,
      "tier": "Story",
      "tags": [
        "aerial",
        "hazard-arena",
        "projectile-heavy"
      ],
      "summary": "A massive jellyfish in Monomon's Archive. Immune to direct hits — you must trigger nearby Uomas to explode against its shield. Less a fight and more a puzzle.",
      "loreQuote": "Intelligent jellyfish guarding Monomon's Archives, shielded by an invulnerable membrane until shocked open.",
      "loreSource": "The Hunter",
      "rewards": [
        "Access to the Teacher's Archive"
      ],
      "attacks": [
        "Electric pulse",
        "Explosive uoma summon"
      ],
      "image": "./assets/bosses/uumuu.webp"
    },
    {
      "id": "vengefly-king",
      "name": "Vengefly King",
      "category": "boss",
      "areaId": "greenpath",
      "areaName": "Greenpath",
      "subArea": null,
      "hp": 55,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "aerial",
        "spawns-adds"
      ],
      "summary": "An oversized Vengefly that calls smaller kin to swarm the player. Encountered above the entrance to Greenpath in a hidden ledge fight.",
      "loreQuote": "Patriarch of the Vengeflies, swooping down from above with screeching cries while summoning its brood to swarm intruders.",
      "loreSource": "The Hunter",
      "rewards": [],
      "attacks": [
        "Dive",
        "Vengefly summon"
      ],
      "image": "./assets/bosses/vengefly-king.webp"
    },
    {
      "id": "watcher-knights",
      "name": "Watcher Knights",
      "category": "boss",
      "areaId": "city-of-tears",
      "areaName": "City of Tears",
      "subArea": null,
      "hp": 1320,
      "optional": false,
      "tier": "Story",
      "tags": [
        "heavy-hitter",
        "ground-control",
        "fast"
      ],
      "summary": "Six elite knights of Lurien the Watcher. They drop from above and engage in escalating numbers, eventually three at once. HP is per knight.",
      "loreQuote": "Discarded shells animated by the Infection's light, rolling and bouncing in pairs to guard Lurien the Watcher's spire.",
      "loreSource": "The Hunter",
      "rewards": [
        "Access to the Crown / Hallownest Crown"
      ],
      "attacks": [
        "Roll",
        "Lunge slash",
        "Wall jump dive"
      ],
      "image": "./assets/bosses/watcher-knights.webp"
    },
    {
      "id": "white-defender",
      "name": "White Defender",
      "category": "boss",
      "areaId": "royal-waterways",
      "areaName": "Royal Waterways",
      "subArea": null,
      "hp": 1600,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "ground-control",
        "fast",
        "heavy-hitter",
        "dream-boss",
        "projectile-heavy"
      ],
      "summary": "Dream variant of the Dung Defender, reachable via his nap spot after the fight. Adds spike geysers and rapid ball storms. Repeatable for diminishing essence.",
      "loreQuote": "Inside Ogrim's noble dream, he fights as the heroic White Defender of Hallownest's golden age.",
      "loreSource": "Dream Essence",
      "rewards": [
        "Essence (300, then 100 per repeat)"
      ],
      "attacks": [
        "Dung ball storm",
        "Dung wave",
        "Underground spike geyser"
      ],
      "image": "./assets/bosses/white-defender.webp"
    },
    {
      "id": "winged-nosk",
      "name": "Winged Nosk",
      "category": "boss",
      "areaId": "godhome",
      "areaName": "Godhome & Dream Realm",
      "subArea": "Godhome",
      "hp": 750,
      "optional": true,
      "tier": "Godhome",
      "tags": [
        "aerial",
        "fast",
        "spawns-adds",
        "projectile-heavy"
      ],
      "summary": "A Godhome-only variant of Nosk that hangs from the ceiling and divebombs from above. Only fightable inside the Hall of Gods or the higher Pantheons.",
      "loreQuote": "Attuned in Godhome with leathery wings, swooping overhead while raining orange globules and Infection balloons.",
      "loreSource": "Godseeker",
      "rewards": [],
      "attacks": [
        "Aerial dive",
        "Hanging ambush",
        "Doppelgänger drop"
      ],
      "image": "./assets/bosses/winged-nosk.webp"
    },
    {
      "id": "xero",
      "name": "Xero",
      "category": "boss",
      "areaId": "resting-grounds",
      "areaName": "Resting Grounds",
      "subArea": null,
      "hp": 350,
      "optional": true,
      "tier": "Dream",
      "tags": [
        "aerial",
        "projectile-heavy",
        "dream-boss"
      ],
      "summary": "A Dream Warrior fought in the Resting Grounds graveyard. The whole fight is about reading the orbits of six homing nails while staying mobile.",
      "loreQuote": "Traitorous warrior slain for raising his nail against the Pale King, now slinging phantom blades across the canyon.",
      "loreSource": "Warrior Dream",
      "rewards": [
        "Essence (100)"
      ],
      "attacks": [
        "Floating nails"
      ],
      "image": "./assets/bosses/xero.webp"
    },
    {
      "id": "zote-the-mighty",
      "name": "Zote the Mighty",
      "category": "boss",
      "areaId": "kingdoms-edge",
      "areaName": "Kingdom's Edge",
      "subArea": "Colosseum of Fools",
      "hp": 1,
      "optional": true,
      "tier": "Optional",
      "tags": [
        "ground-control"
      ],
      "summary": "Comic relief turned arena combatant. Appears as a fight in the Trial of the Warrior, after a brief pre-fight monologue.",
      "loreQuote": "Self-proclaimed knight of great renown wielding \"Life Ender.\" Flails furiously with zero actual threat.",
      "loreSource": "Colosseum Spectator",
      "rewards": [
        "Hunter's Journal entry"
      ],
      "attacks": [
        "Wide swing",
        "Vertical lunge"
      ],
      "image": "./assets/bosses/zote-the-mighty.webp"
    }
  ],
  "charms": [
    {
      "id": "wayward-compass",
      "name": "Wayward Compass",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 1,
      "charmType": "utility",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Sly's shop in Dirtmouth.",
      "effect": "Reveals the Knight's location on the map.",
      "summary": "Without this charm, the map only shows rooms — not where you are inside them. Often the first charm players buy.",
      "loreQuote": "Whispers its location to the bearer whenever a map is open, allowing wanderers to pinpoint their current location.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 2,
      "image": "./assets/charms/wayward-compass.webp"
    },
    {
      "id": "gathering-swarm",
      "name": "Gathering Swarm",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 1,
      "charmType": "utility",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Sly's shop in Dirtmouth.",
      "effect": "A swarm of flies retrieves dropped geo for you.",
      "summary": "Loose geo that scatters when the Knight takes damage is automatically pulled back. Most useful in early-game grinds.",
      "loreQuote": "A swarm will follow the bearer and gather up any loose Geo. Useful for those who cannot bear to leave anything behind.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 3,
      "image": "./assets/charms/gathering-swarm.webp"
    },
    {
      "id": "stalwart-shell",
      "name": "Stalwart Shell",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "survival",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Sly's shop in Dirtmouth.",
      "effect": "Recover from damage more quickly.",
      "summary": "Doubles the Knight's invincibility window after taking a hit. Pairs well with Quick Focus runs and aggressive playstyles.",
      "loreQuote": "Builds resilience. When recovering from damage, the bearer will remain invulnerable for longer.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 4,
      "image": "./assets/charms/stalwart-shell.webp"
    },
    {
      "id": "soul-catcher",
      "name": "Soul Catcher",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "soul",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "location": "Ancestral Mound — found in a chamber above the Snail Shaman's hut, behind a Husk Hornhead.",
      "effect": "More SOUL is gained when striking enemies with the nail.",
      "summary": "+3 SOUL per nail hit on top of the base 11. Crucial for spell-heavy playstyles before Soul Eater.",
      "loreQuote": "Used by shamans to draw more Soul from the world around them. Increases the amount of Soul gained when striking an enemy.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 5,
      "image": "./assets/charms/soul-catcher.webp"
    },
    {
      "id": "shaman-stone",
      "name": "Shaman Stone",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 3,
      "charmType": "spell",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "location": "Salubra's hut in the Forgotten Crossroads.",
      "effect": "Spells deal more damage and travel further.",
      "summary": "+33% damage on Vengeful Spirit/Shade Soul, Howling Wraiths/Abyss Shriek, and Desolate Dive/Descending Dark. Backbone of any spellcaster build.",
      "loreQuote": "Said to contain the knowledge of past generations of shaman. Increases the power of spells, dealing more damage to foes.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 6,
      "image": "./assets/charms/shaman-stone.webp"
    },
    {
      "id": "soul-eater",
      "name": "Soul Eater",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 4,
      "charmType": "soul",
      "areaId": "resting-grounds",
      "areaName": "Resting Grounds",
      "subArea": null,
      "location": "Resting Grounds — found in a hidden alcove near the spirit Galien's grave.",
      "effect": "Greatly increases SOUL gained from striking enemies.",
      "summary": "Stronger version of Soul Catcher: +8 SOUL per hit on top of the base 11. Cannot be equipped at the same time as Soul Catcher.",
      "loreQuote": "Forgotten shaman artifact, used to draw Soul from still-living creatures. Greatly increases Soul gained from strikes.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 7,
      "image": "./assets/charms/soul-eater.webp"
    },
    {
      "id": "dashmaster",
      "name": "Dashmaster",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "mobility",
      "areaId": "royal-waterways",
      "areaName": "Royal Waterways",
      "subArea": null,
      "location": "Royal Waterways — behind a hidden wall near the dung pool, requires Mantis Claw to reach.",
      "effect": "Reduces the cooldown of the dash and enables a downward dash.",
      "summary": "Shortens dash cooldown from 0.6 to 0.4 seconds and unlocks a vertical down-dash. Essential for speedruns and precision platforming.",
      "loreQuote": "Bears the likeness of an eccentric bug known only as \"The Dashmaster\". Lets the bearer dash more often and downward.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 8,
      "image": "./assets/charms/dashmaster.webp"
    },
    {
      "id": "sprintmaster",
      "name": "Sprintmaster",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 1,
      "charmType": "mobility",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Sly's shop in Dirtmouth — appears in his expanded inventory after the Shopkeeper's Key is delivered.",
      "effect": "Increases the Knight's running speed.",
      "summary": "+25% horizontal walk/run speed. Stackable with Dashmaster and Quick Slash for movement-focused builds.",
      "loreQuote": "Bears the likeness of a strange bug known only as \"The Sprintmaster\". Increases the running speed of the bearer.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 9,
      "image": "./assets/charms/sprintmaster.webp"
    },
    {
      "id": "grubsong",
      "name": "Grubsong",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 1,
      "charmType": "soul",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "location": "Grubfather's reward for rescuing 10 grubs across Hallownest.",
      "effect": "Recover SOUL each time the Knight takes damage.",
      "summary": "Gain 10 SOUL per mask of damage taken. Trivializes Focus-based survival when paired with Quick Focus.",
      "loreQuote": "Contains the gratitude of freed grubs. Gain Soul when taking damage.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 10,
      "image": "./assets/charms/grubsong.webp"
    },
    {
      "id": "grubberflys-elegy",
      "name": "Grubberfly's Elegy",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 3,
      "charmType": "nail",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "location": "Grubfather's reward for rescuing all 46 grubs.",
      "effect": "While at full health, swinging the nail releases a beam of energy.",
      "summary": "A horizontal projectile shoots out on every nail swing at max HP. The Knight loses the buff after a single hit. The endgame reward for rescuing every grub.",
      "loreQuote": "Contains the gratitude of grubs who will move to the next stage of their lives. Fires beams of white-hot energy at full health.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 11,
      "image": "./assets/charms/grubberflys-elegy.webp"
    },
    {
      "id": "unbreakable-heart",
      "name": "Unbreakable Heart",
      "category": "charm",
      "fragileSubtitle": "Upgraded from Fragile Heart (Fungal Wastes)",
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "survival",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Divine's tent in Dirtmouth, after the Grimm Troupe arrives.",
      "effect": "Increases health by 2 masks. No longer breaks on death.",
      "summary": "Permanent version of Fragile Heart. Requires Divine of the Grimm Troupe to forge — costs an additional 15,000 geo on top of the base charm.",
      "loreQuote": "Increases the health of the bearer by two Masks. This charm is unbreakable.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 12,
      "image": "./assets/charms/unbreakable-heart.webp"
    },
    {
      "id": "unbreakable-greed",
      "name": "Unbreakable Greed",
      "category": "charm",
      "fragileSubtitle": "Upgraded from Fragile Greed (Fungal Wastes)",
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "utility",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Divine's tent in Dirtmouth, after the Grimm Troupe arrives.",
      "effect": "Enemies drop 20% more geo. No longer breaks on death.",
      "summary": "Permanent version of Fragile Greed, forged by Divine for 9,000 geo on top of the broken charm.",
      "loreQuote": "Causes the bearer to find more Geo when defeating enemies. This charm is unbreakable.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 13,
      "image": "./assets/charms/unbreakable-greed.webp"
    },
    {
      "id": "unbreakable-strength",
      "name": "Unbreakable Strength",
      "category": "charm",
      "fragileSubtitle": "Upgraded from Fragile Strength (Fungal Wastes)",
      "exclusiveWith": [],
      "notchCost": 3,
      "charmType": "nail",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Divine's tent in Dirtmouth, after the Grimm Troupe arrives.",
      "effect": "Increases nail damage by 50%. No longer breaks on death.",
      "summary": "Permanent version of Fragile Strength. Forged by Divine for an extra 15,000 geo on top of the broken charm.",
      "loreQuote": "Strengthens the bearer, increasing Nail damage dealt to enemies by 50%. This charm is unbreakable.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 14,
      "image": "./assets/charms/unbreakable-strength.webp"
    },
    {
      "id": "spell-twister",
      "name": "Spell Twister",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "spell",
      "areaId": "city-of-tears",
      "areaName": "City of Tears",
      "subArea": null,
      "location": "Atop the Soul Sanctum tower, accessible after defeating the Soul Master.",
      "effect": "Reduces the SOUL cost of casting spells.",
      "summary": "Each spell costs 24 SOUL instead of 33, letting the Knight cast four spells from a full bar instead of three. Mandatory in caster builds.",
      "loreQuote": "Reflecting the desires of the Soul Sanctum for mastery over Soul, it reduces the Soul cost of casting spells from 33 to 24.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 15,
      "image": "./assets/charms/spell-twister.webp"
    },
    {
      "id": "steady-body",
      "name": "Steady Body",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 1,
      "charmType": "nail",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "location": "Salubra's hut in the Forgotten Crossroads.",
      "effect": "Removes the recoil the Knight suffers when striking enemies.",
      "summary": "Lets the Knight stand its ground while hitting tall foes or pogo targets. A favorite in tight platforming and Path of Pain runs.",
      "loreQuote": "Keeps its bearer from recoiling backwards when they strike an enemy with a nail.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 16,
      "image": "./assets/charms/steady-body.webp"
    },
    {
      "id": "heavy-blow",
      "name": "Heavy Blow",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "nail",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Sly's shop in Dirtmouth — appears in his expanded inventory after the Shopkeeper's Key is delivered.",
      "effect": "Knocks enemies back further when struck.",
      "summary": "Boosts horizontal knockback. Useful for pushing dangerous mobs off platforms or interrupting attack cycles.",
      "loreQuote": "Formed from the nails of fallen warriors. Increases the force of the bearer's nail, causing enemies to recoil further and stagger sooner.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 17,
      "image": "./assets/charms/heavy-blow.webp"
    },
    {
      "id": "quick-slash",
      "name": "Quick Slash",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 3,
      "charmType": "nail",
      "areaId": "kingdoms-edge",
      "areaName": "Kingdom's Edge",
      "subArea": null,
      "location": "Kingdom's Edge — in a hidden room above the Whispering Root, accessible after Mantis Claw + Monarch Wings.",
      "effect": "Strike with the nail much more rapidly.",
      "summary": "Reduces the nail swing cooldown by ~0.25s, increasing damage-per-second by roughly 70%. The single strongest melee charm.",
      "loreQuote": "Born from imperfect, discarded nails that have fused together. The nails still long to be wielded—dramatically speeds up Nail strikes.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 18,
      "image": "./assets/charms/quick-slash.webp"
    },
    {
      "id": "longnail",
      "name": "Longnail",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "nail",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "location": "Salubra's hut in the Forgotten Crossroads.",
      "effect": "Increases the range of the Knight's nail.",
      "summary": "+15% nail range. Stacks additively with Mark of Pride for the longest possible reach in the game.",
      "loreQuote": "Increases the range of the bearer's nail by 15%, allowing them to strike foes from further away.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 19,
      "image": "./assets/charms/longnail.webp"
    },
    {
      "id": "mark-of-pride",
      "name": "Mark of Pride",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 3,
      "charmType": "nail",
      "areaId": "fungal-wastes",
      "areaName": "Fungal Wastes",
      "subArea": null,
      "location": "Mantis Village — earned by defeating the Mantis Lords and being honored by the tribe.",
      "effect": "Increases the range of the Knight's nail even further.",
      "summary": "+25% nail range, the largest single-charm reach buff. Stacks additively with Longnail.",
      "loreQuote": "Freely given by the Mantis Tribe to those they respect. Greatly increases the range of the bearer's nail by 25%.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 20,
      "image": "./assets/charms/mark-of-pride.webp"
    },
    {
      "id": "fury-of-the-fallen",
      "name": "Fury of the Fallen",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "nail",
      "areaId": "howling-cliffs",
      "areaName": "Howling Cliffs",
      "subArea": "King's Pass",
      "location": "King's Pass — found in an alcove above the cliffs, near the very start of the game.",
      "effect": "Greatly increases nail damage when reduced to one mask.",
      "summary": "+75% nail damage at exactly one mask of health. Risky but extraordinarily strong for skilled play.",
      "loreQuote": "Embodies the fury and heroism that comes upon those who are about to die. Greatly increases Nail strength at 1 Mask.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 21,
      "image": "./assets/charms/fury-of-the-fallen.webp"
    },
    {
      "id": "thorns-of-agony",
      "name": "Thorns of Agony",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 1,
      "charmType": "survival",
      "areaId": "greenpath",
      "areaName": "Greenpath",
      "subArea": null,
      "location": "Greenpath — in a vine-bound chamber behind a thicket, accessible with the Mothwing Cloak.",
      "effect": "Sprouts thorns when the Knight is damaged, hurting nearby foes.",
      "summary": "Deals 1 mask of damage to enemies adjacent to the Knight when struck. Cheap and useful for early-game crowds.",
      "loreQuote": "Senses the pain of its bearer and lashes out at the world around them when damaged.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 22,
      "image": "./assets/charms/thorns-of-agony.webp"
    },
    {
      "id": "baldur-shell",
      "name": "Baldur Shell",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "survival",
      "areaId": "howling-cliffs",
      "areaName": "Howling Cliffs",
      "subArea": null,
      "location": "Howling Cliffs — found in a baldur skull, requires the Mothwing Cloak to reach.",
      "effect": "Protects the Knight while focusing, blocking up to four hits.",
      "summary": "A baldur shell sprouts over the Knight's head during Focus. The shell breaks after blocking four hits and regenerates at a bench.",
      "loreQuote": "Protects its bearer with a hard shell while focusing Soul. Blocks up to four hits before shattering until benched.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 23,
      "image": "./assets/charms/baldur-shell.webp"
    },
    {
      "id": "flukenest",
      "name": "Flukenest",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 3,
      "charmType": "spell",
      "areaId": "royal-waterways",
      "areaName": "Royal Waterways",
      "subArea": null,
      "location": "Royal Waterways — reward for defeating Flukemarm in her hidden chamber.",
      "effect": "Replaces Vengeful Spirit with a swarm of flukes.",
      "summary": "Transforms the projectile spells into homing fluke larvae. Damage drops nominally but skyrockets when combined with Defender's Crest.",
      "loreQuote": "Living charm born in the gut of a Flukemarm. Transforms Vengeful Spirit / Shade Soul into a horde of volatile baby flukes.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 24,
      "image": "./assets/charms/flukenest.webp"
    },
    {
      "id": "defenders-crest",
      "name": "Defender's Crest",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 1,
      "charmType": "utility",
      "areaId": "royal-waterways",
      "areaName": "Royal Waterways",
      "subArea": null,
      "location": "Royal Waterways — Dung Defender's reward after defeating him in his pit.",
      "effect": "Releases a constant cloud of foul-smelling dung that damages enemies.",
      "summary": "Surrounds the Knight in a poison cloud and modifies Vengeful Spirit, Howling Wraiths, Desolate Dive, and Flukenest to deal lingering poison damage.",
      "loreQuote": "Unique charm bestowed by the King of Hallownest to his most loyal knight. Emits a heroic odor that damages nearby foes.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 25,
      "image": "./assets/charms/defenders-crest.webp"
    },
    {
      "id": "glowing-womb",
      "name": "Glowing Womb",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "summon",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "location": "Forgotten Crossroads — accessed from Crystal Peak via a Crystal Heart launch into a hidden chamber.",
      "effect": "Spawns small hatchlings that fight for the Knight.",
      "summary": "Periodically births a hatchling that homes onto the nearest enemy. Each costs SOUL — combine with Soul Eater for a constant swarm.",
      "loreQuote": "Drains the Soul of its bearer and uses it to birth hatchlings that chase down and explode upon foes.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 26,
      "image": "./assets/charms/glowing-womb.webp"
    },
    {
      "id": "quick-focus",
      "name": "Quick Focus",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 3,
      "charmType": "survival",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "location": "Salubra's hut in the Forgotten Crossroads.",
      "effect": "Focus heals the Knight faster.",
      "summary": "Reduces the Focus animation from 1.83s to 1.33s. Lifesaver against the faster late-game bosses.",
      "loreQuote": "A charm containing a crystal lens. Increases the speed of focusing Soul, allowing the bearer to heal much faster.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 27,
      "image": "./assets/charms/quick-focus.webp"
    },
    {
      "id": "deep-focus",
      "name": "Deep Focus",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 4,
      "charmType": "survival",
      "areaId": "crystal-peak",
      "areaName": "Crystal Peak",
      "subArea": null,
      "location": "Crystal Peak — behind a Simple Key-locked door in the Deep Focus Cavern.",
      "effect": "Focus heals twice as much, but takes longer.",
      "summary": "Each Focus restores two masks instead of one but takes ~50% longer to channel. Excellent in survival builds with Quick Focus or Baldur Shell.",
      "loreQuote": "Naturally formed within a crystal over a long period. Draws in Soul slowly, healing two Masks of damage at once.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 28,
      "image": "./assets/charms/deep-focus.webp"
    },
    {
      "id": "lifeblood-heart",
      "name": "Lifeblood Heart",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "survival",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": null,
      "location": "Salubra's hut in the Forgotten Crossroads.",
      "effect": "Grants two extra blue Lifeblood masks at every bench.",
      "summary": "Adds 2 Lifeblood (blue) masks that absorb damage before the regular health bar. Renewed by resting.",
      "loreQuote": "Contains a living core that seeps precious Lifeblood, coating the bearer in two temporary extra Masks on rest.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 29,
      "image": "./assets/charms/lifeblood-heart.webp"
    },
    {
      "id": "lifeblood-core",
      "name": "Lifeblood Core",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 3,
      "charmType": "survival",
      "areaId": "the-abyss",
      "areaName": "The Abyss",
      "subArea": null,
      "location": "Abyss — in the Lifeblood Core chamber, requires Crystal Heart + Monarch Wings to reach.",
      "effect": "Grants four extra blue Lifeblood masks at every bench.",
      "summary": "Same as Lifeblood Heart but doubled. Stacks with Lifeblood Heart, Joni's Blessing, and various bench-side blue masks for a fat Lifeblood pool.",
      "loreQuote": "Contains a living core that bleeds precious Lifeblood. Grants four temporary Lifeblood Masks on rest.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 30,
      "image": "./assets/charms/lifeblood-core.webp"
    },
    {
      "id": "jonis-blessing",
      "name": "Joni's Blessing",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 4,
      "charmType": "survival",
      "areaId": "howling-cliffs",
      "areaName": "Howling Cliffs",
      "subArea": null,
      "location": "Joni's Repose in the Howling Cliffs.",
      "effect": "Converts every white mask to a blue Lifeblood mask. Cannot Focus to heal.",
      "summary": "Replaces the entire health bar with Lifeblood. The Knight can no longer heal mid-fight — only at benches.",
      "loreQuote": "Blessed by Joni, the kindly heretic. Converts all health into Lifeblood and boosts capacity by 40%, preventing Focus healing.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 31,
      "image": "./assets/charms/jonis-blessing.webp"
    },
    {
      "id": "hiveblood",
      "name": "Hiveblood",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 4,
      "charmType": "survival",
      "areaId": "kingdoms-edge",
      "areaName": "Kingdom's Edge",
      "subArea": "The Hive (Kingdom's Edge)",
      "location": "The Hive — reward for defeating the Hive Knight.",
      "effect": "Slowly regenerates the most recent mask of damage.",
      "summary": "Every 10 seconds, the last damaged mask regenerates while standing still or moving. Doesn't help in combat windows but stretches expeditions.",
      "loreQuote": "Golden nugget of the Hive's precious hardened nectar. Passively heals the most recent Mask of damage over 10 seconds.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 32,
      "image": "./assets/charms/hiveblood.webp"
    },
    {
      "id": "spore-shroom",
      "name": "Spore Shroom",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 1,
      "charmType": "survival",
      "areaId": "fungal-wastes",
      "areaName": "Fungal Wastes",
      "subArea": null,
      "location": "Fungal Wastes — found in a hidden alcove near the Mushroom Lord's grave site.",
      "effect": "Releases a damaging spore cloud while the Knight is focusing.",
      "summary": "Triggers a small poison cloud every time the Knight Focuses to heal. Pairs with Defender's Crest for permanent stacked poison.",
      "loreQuote": "Composed of living fungal matter. Disperses a cloud of damaging spores whenever Soul is focused.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 33,
      "image": "./assets/charms/spore-shroom.webp"
    },
    {
      "id": "sharp-shadow",
      "name": "Sharp Shadow",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "mobility",
      "areaId": "deepnest",
      "areaName": "Deepnest",
      "subArea": null,
      "location": "Deepnest — behind a fragile wall in the Failed Tramway, reached via Shade Cloak.",
      "effect": "Shade Cloak dashes deal damage and travel further.",
      "summary": "The Shade Cloak now damages enemies it passes through and lasts slightly longer. Combine with Dashmaster for a near-constant dash.",
      "loreQuote": "Contains a forbidden spell that transforms shadows into deadly weapons. Shade Cloak dashes extend further and deal Nail damage.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 34,
      "image": "./assets/charms/sharp-shadow.webp"
    },
    {
      "id": "shape-of-unn",
      "name": "Shape of Unn",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "survival",
      "areaId": "greenpath",
      "areaName": "Greenpath",
      "subArea": "Lake of Unn",
      "location": "Talk to the slug atop Lake of Unn in Greenpath after acquiring Isma's Tear.",
      "effect": "Allows the Knight to slide while Focusing.",
      "summary": "Lets the Knight slither during the Focus animation. Used to dodge boss attacks while healing — and to access a few platforming secrets.",
      "loreQuote": "Reveals the form of Unn within the bearer. Allows moving smoothly along the ground while focusing Soul.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 35,
      "image": "./assets/charms/shape-of-unn.webp"
    },
    {
      "id": "nailmasters-glory",
      "name": "Nailmaster's Glory",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 1,
      "charmType": "nail",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Gifted by Sheo after the Knight learns all three Nail Arts (Cyclone Slash, Dash Slash, Great Slash).",
      "effect": "Nail Arts charge twice as fast.",
      "summary": "Halves Nail Art charge time. Required to make Great Slash and Cyclone Slash genuinely usable in combat.",
      "loreQuote": "Contains the passion, skill, and regrets of a Nailmaster. Cuts Nail Art charge time cleanly in half.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 36,
      "image": "./assets/charms/nailmasters-glory.webp"
    },
    {
      "id": "weaversong",
      "name": "Weaversong",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 2,
      "charmType": "summon",
      "areaId": "deepnest",
      "areaName": "Deepnest",
      "subArea": "Weavers' Den",
      "location": "Weavers' Den, deep in Deepnest.",
      "effect": "Spawns up to three weaverling allies that attack enemies.",
      "summary": "Constantly maintains a trio of weaverling minions. They follow the Knight and deal nominal damage, but distract enemies remarkably well.",
      "loreQuote": "Silken charm containing a song of farewell left by the Weavers. Summons nimble Weaverlings to attack foes.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 37,
      "image": "./assets/charms/weaversong.webp"
    },
    {
      "id": "dream-wielder",
      "name": "Dream Wielder",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 1,
      "charmType": "soul",
      "areaId": "resting-grounds",
      "areaName": "Resting Grounds",
      "subArea": "Spirits' Glade",
      "location": "Awarded by the Seer in Spirit's Glade after collecting 500 dream essence.",
      "effect": "Dream Nail charges faster and harvests more SOUL from dreaming enemies.",
      "summary": "Cuts Dream Nail charge time by ~25% and increases SOUL drain on enemies. A budget pick for late-game dream essence farming.",
      "loreQuote": "Transient charm created for those who wield the Dream Nail and collect Essence. Speeds Dream Nail charge and doubles Soul gained.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 38,
      "image": "./assets/charms/dream-wielder.webp"
    },
    {
      "id": "dreamshield",
      "name": "Dreamshield",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [],
      "notchCost": 3,
      "charmType": "survival",
      "areaId": "resting-grounds",
      "areaName": "Resting Grounds",
      "subArea": null,
      "location": "Resting Grounds — behind a hidden wall in the lower section, requires Desolate Dive.",
      "effect": "A shield orbits the Knight, blocking projectiles and damaging enemies.",
      "summary": "Spins a small protective shield around the Knight. Blocks small projectiles and deals minor contact damage; pauses when Focusing.",
      "loreQuote": "Defensive charm once wielded by a tribe that could shape dreams. Conjures an orbiting shield that blocks projectiles and strikes foes.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 39,
      "image": "./assets/charms/dreamshield.webp"
    },
    {
      "id": "carefree-melody",
      "name": "Carefree Melody",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [
        "grimmchild"
      ],
      "notchCost": 3,
      "charmType": "survival",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Brumm in Dirtmouth, after Banishing the Grimm Troupe with his unbreathed accordion.",
      "effect": "Hums a charmed tune that occasionally nullifies incoming damage.",
      "summary": "Each incoming hit has a ~20% chance to be cancelled entirely. Replaces Grimmchild if the Knight chooses the Banishment route in the Grimm Troupe questline.",
      "loreQuote": "Token of friendship containing a song of protection. Grants an escalating chance to completely negate incoming damage.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 40,
      "image": "./assets/charms/carefree-melody.webp"
    },
    {
      "id": "grimmchild",
      "name": "Grimmchild",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [
        "carefree-melody"
      ],
      "notchCost": 2,
      "charmType": "summon",
      "areaId": "dirtmouth",
      "areaName": "Dirtmouth",
      "subArea": null,
      "location": "Speak to Troupe Master Grimm in Dirtmouth, then complete the Ritual to grow the Grimmchild.",
      "effect": "Summons a Grimmchild that fights alongside the Knight.",
      "summary": "An evolving companion charm. The Grimmchild grows into more dangerous forms as the Knight collects flames for the Grimm Troupe quest, ending at level 4.",
      "loreQuote": "Worn by those who take part in the Grimm Troupe's Ritual. Summons a flying companion that fires scarlet flames.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 40,
      "image": "./assets/charms/grimmchild.webp"
    },
    {
      "id": "kingsoul",
      "name": "Kingsoul",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [
        "void-heart"
      ],
      "notchCost": 5,
      "charmType": "soul",
      "areaId": "ancient-basin",
      "areaName": "Ancient Basin",
      "subArea": null,
      "location": "Reforged by collecting both Kingsoul halves: the Queen's Fragment from White Lady and the King's Fragment from the White Palace.",
      "effect": "Slowly generates SOUL while idle.",
      "summary": "The reunited halves of the White Lady's and the Pale King's gifts. Quietly trickles SOUL into the meter. Required to access the Birthplace.",
      "loreQuote": "Holy charm symbolising a union between higher beings. Continuously regenerates Soul over time.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 41,
      "image": "./assets/charms/kingsoul.webp"
    },
    {
      "id": "void-heart",
      "name": "Void Heart",
      "category": "charm",
      "fragileSubtitle": null,
      "exclusiveWith": [
        "kingsoul"
      ],
      "notchCost": 0,
      "charmType": "utility",
      "areaId": "the-abyss",
      "areaName": "The Abyss",
      "subArea": "Birthplace",
      "location": "Birthplace at the bottom of the Abyss, equipped automatically upon entry while wearing the Kingsoul.",
      "effect": "Unifies the Knight with the void. Cannot be unequipped; enables alternate endings.",
      "summary": "Replaces the Kingsoul after taking it into the Birthplace at the bottom of the Abyss. Pacifies all Siblings and unlocks the Dream No More ending and the Pantheon of Hallownest.",
      "loreQuote": "An emptiness that was hidden within, now unconstrained. Unifies the void under the bearer's will.",
      "loreSource": "Charm Inscription",
      "inventoryOrder": 41,
      "image": "./assets/charms/void-heart.webp"
    }
  ],
  "skills": [
    {
      "id": "abyss-shriek",
      "name": "Abyss Shriek",
      "category": "skill",
      "skillType": "Spell",
      "soulCost": 33,
      "damage": "80 (120 w/ Shaman Stone)",
      "areaId": "the-abyss",
      "areaName": "The Abyss",
      "subArea": null,
      "acquisition": "Found in a chamber at the heart of the Abyss, requires the King's Brand.",
      "effect": "Unleash a more powerful shriek that engulfs enemies in shadow.",
      "summary": "Howling Wraiths' upgrade. Four void-touched wraiths sweep upward, dealing massive AoE damage.",
      "loreQuote": "Four Void-born shrieks erupt skyward—the highest single-cast burst damage in Hallownest.",
      "loreSource": "Shaman's Rite",
      "upgradeOf": "howling-wraiths",
      "upgradesTo": null,
      "image": "./assets/skills/abyss-shriek.webp"
    },
    {
      "id": "descending-dark",
      "name": "Descending Dark",
      "category": "skill",
      "skillType": "Spell",
      "soulCost": 33,
      "damage": "60 (88 w/ Shaman Stone)",
      "areaId": "crystal-peak",
      "areaName": "Crystal Peak",
      "subArea": null,
      "acquisition": "Found at the bottom of Crystal Peak's hidden Crystal Shrine.",
      "effect": "Smash downward with greater force, granting brief invulnerability.",
      "summary": "Desolate Dive's upgrade. Bigger shockwave, higher damage, and an i-frame window on the way down.",
      "loreQuote": "Void-crushed slam erupting in twin shockwaves. Grants ~0.4s of critical invulnerability frames mid-combat.",
      "loreSource": "Shaman's Rite",
      "upgradeOf": "desolate-dive",
      "upgradesTo": null,
      "image": "./assets/skills/descending-dark.webp"
    },
    {
      "id": "desolate-dive",
      "name": "Desolate Dive",
      "category": "skill",
      "skillType": "Spell",
      "soulCost": 33,
      "damage": "35 (53 w/ Shaman Stone)",
      "areaId": "city-of-tears",
      "areaName": "City of Tears",
      "subArea": "Soul Sanctum",
      "acquisition": "Reward for defeating the Soul Master atop the Soul Sanctum.",
      "effect": "Smash downward with a soul-empowered nail blast.",
      "summary": "Launches the Knight straight down. Damages enemies on impact and produces a shockwave that breaks soul-cracked floors.",
      "loreQuote": "Strike the ground with a concentrated force of Soul, shattering weak floors and granting brief invulnerability.",
      "loreSource": "Shaman's Rite",
      "upgradeOf": null,
      "upgradesTo": "descending-dark",
      "image": "./assets/skills/desolate-dive.webp"
    },
    {
      "id": "howling-wraiths",
      "name": "Howling Wraiths",
      "category": "skill",
      "skillType": "Spell",
      "soulCost": 33,
      "damage": "39 (60 w/ Shaman Stone)",
      "areaId": "howling-cliffs",
      "areaName": "Howling Cliffs",
      "subArea": null,
      "acquisition": "Found in a sealed room within Howling Cliffs, accessed via the Mothwing Cloak.",
      "effect": "Unleash a cone of howling wraiths upward.",
      "summary": "Casts three spectral wraiths above the Knight in a vertical arc. Best used against high-flying or grounded targets standing close enough.",
      "loreQuote": "Blast foes above with screaming Soul. Found amidst the quiet overgrown mound of Fog Canyon's northern edge.",
      "loreSource": "Shaman's Rite",
      "upgradeOf": null,
      "upgradesTo": "abyss-shriek",
      "image": "./assets/skills/howling-wraiths.webp"
    },
    {
      "id": "shade-soul",
      "name": "Shade Soul",
      "category": "skill",
      "skillType": "Spell",
      "soulCost": 33,
      "damage": "30 (40 w/ Shaman Stone)",
      "areaId": "city-of-tears",
      "areaName": "City of Tears",
      "subArea": null,
      "acquisition": "Found in a hidden chamber accessed via the Pleasure House and the Tower of Love key.",
      "effect": "Launch a darker, more powerful spirit at enemies.",
      "summary": "Vengeful Spirit's upgraded form. Doubles damage and travels slightly faster, with a heavier, void-touched visual.",
      "loreQuote": "Upgraded spirit infused with Void, piercing through solid shields and tearing across the room.",
      "loreSource": "Shaman's Rite",
      "upgradeOf": "vengeful-spirit",
      "upgradesTo": null,
      "image": "./assets/skills/shade-soul.webp"
    },
    {
      "id": "vengeful-spirit",
      "name": "Vengeful Spirit",
      "category": "skill",
      "skillType": "Spell",
      "soulCost": 33,
      "damage": "15 (20 w/ Shaman Stone)",
      "areaId": "forgotten-crossroads",
      "areaName": "Forgotten Crossroads",
      "subArea": "Ancestral Mound",
      "acquisition": "Taught by the Snail Shaman in the Ancestral Mound.",
      "effect": "Launch a vengeful spirit at enemies.",
      "summary": "Releases a horizontal spectral projectile. The Knight's first dedicated ranged attack and the path to Soul Master.",
      "loreQuote": "Conjure a spirit that will fly forward and burn foes in its path. Born of the Ancestral Mound's twisted shamans.",
      "loreSource": "Shaman's Rite",
      "upgradeOf": null,
      "upgradesTo": "shade-soul",
      "image": "./assets/skills/vengeful-spirit.webp"
    },
    {
      "id": "cyclone-slash",
      "name": "Cyclone Slash",
      "category": "skill",
      "skillType": "Nail Art",
      "soulCost": 0,
      "damage": "1.25× per hit (up to 6 hits)",
      "areaId": "howling-cliffs",
      "areaName": "Howling Cliffs",
      "subArea": null,
      "acquisition": "Taught by Nailmaster Mato in the Howling Cliffs.",
      "effect": "Whirl the nail in a damaging spinning attack.",
      "summary": "Hold the nail button while standing still to spin in place, hitting all sides repeatedly. Strong against tightly packed enemies.",
      "loreQuote": "Nailmaster Mato's whirling storm: tap Attack repeatedly to extend the spin and shred surrounded foes.",
      "loreSource": "Nailmaster's Scroll",
      "upgradeOf": null,
      "upgradesTo": null,
      "image": "./assets/skills/cyclone-slash.webp"
    },
    {
      "id": "dash-slash",
      "name": "Dash Slash",
      "category": "skill",
      "skillType": "Nail Art",
      "soulCost": 0,
      "damage": "2.5× Nail Damage",
      "areaId": "kingdoms-edge",
      "areaName": "Kingdom's Edge",
      "subArea": null,
      "acquisition": "Taught by Nailmaster Oro in Kingdom's Edge.",
      "effect": "Dash forward with a charged slash, dealing heavy damage.",
      "summary": "After charging the nail art, release while moving to dart forward with extended reach. Best of the three nail arts for closing distance.",
      "loreQuote": "Nailmaster Oro's lethal lunge: strike straight out of a dash to punish distant foes safely.",
      "loreSource": "Nailmaster's Scroll",
      "upgradeOf": null,
      "upgradesTo": null,
      "image": "./assets/skills/dash-slash.webp"
    },
    {
      "id": "great-slash",
      "name": "Great Slash",
      "category": "skill",
      "skillType": "Nail Art",
      "soulCost": 0,
      "damage": "2.5× Nail Damage",
      "areaId": "greenpath",
      "areaName": "Greenpath",
      "subArea": null,
      "acquisition": "Taught by Nailmaster Sheo in the Greenpath underflow rooms.",
      "effect": "Unleash a massive, wide-arc slash from the nail.",
      "summary": "The flagship nail art: a powerful horizontal slash with extreme reach. Most rewarding when paired with Fragile Strength and Nailmaster's Glory.",
      "loreQuote": "Nailmaster Sheo's signature technique: unleash a vast horizontal cleave in front of the Knight.",
      "loreSource": "Nailmaster's Scroll",
      "upgradeOf": null,
      "upgradesTo": null,
      "image": "./assets/skills/great-slash.webp"
    },
    {
      "id": "crystal-heart",
      "name": "Crystal Heart",
      "category": "skill",
      "skillType": "Movement",
      "soulCost": 0,
      "damage": "Super Dash",
      "areaId": "crystal-peak",
      "areaName": "Crystal Peak",
      "subArea": null,
      "acquisition": "Found in the deepest chamber of Crystal Peak, past the Crystal Guardian.",
      "effect": "Channel crystal energy to dash across long distances.",
      "summary": "Hold the skill button to charge, then release for a long horizontal or vertical super-dash. Required to clear several crystal-walled rooms.",
      "loreQuote": "Energy core of an ancient mining golem that propels the bearer horizontally across vast chasms.",
      "loreSource": "Ancient Artifact",
      "upgradeOf": null,
      "upgradesTo": null,
      "image": "./assets/skills/crystal-heart.webp"
    },
    {
      "id": "ismas-tear",
      "name": "Isma's Tear",
      "category": "skill",
      "skillType": "Movement",
      "soulCost": 0,
      "damage": "Acid Immunity",
      "areaId": "royal-waterways",
      "areaName": "Royal Waterways",
      "subArea": "Isma's Grove",
      "acquisition": "Found in Isma's Grove, deep in the Royal Waterways.",
      "effect": "Walk and swim safely through pools of acid.",
      "summary": "Grants immunity to the acid that fills Royal Waterways and parts of Greenpath. Required for several mid-to-late-game routes.",
      "loreQuote": "Fruit of a single, hardened tear. Protects the bearer from the scorching acid pools of Hallownest.",
      "loreSource": "Ancient Artifact",
      "upgradeOf": null,
      "upgradesTo": null,
      "image": "./assets/skills/ismas-tear.webp"
    },
    {
      "id": "mantis-claw",
      "name": "Mantis Claw",
      "category": "skill",
      "skillType": "Movement",
      "soulCost": 0,
      "damage": "Wall Cling & Jump",
      "areaId": "fungal-wastes",
      "areaName": "Fungal Wastes",
      "subArea": "Mantis Village",
      "acquisition": "Defeat the Mantis Lords in the Fungal Wastes.",
      "effect": "Wall-cling and wall-jump from any vertical surface.",
      "summary": "Allows the Knight to grip walls and leap off them. The single biggest exploration unlock in the entire game.",
      "loreQuote": "Carved from bone by the Mantis Tribe, letting the Knight cling to vertical walls and leap upward.",
      "loreSource": "Ancient Artifact",
      "upgradeOf": null,
      "upgradesTo": null,
      "image": "./assets/skills/mantis-claw.webp"
    },
    {
      "id": "monarch-wings",
      "name": "Monarch Wings",
      "category": "skill",
      "skillType": "Movement",
      "soulCost": 0,
      "damage": "Double Jump",
      "areaId": "ancient-basin",
      "areaName": "Ancient Basin",
      "subArea": null,
      "acquisition": "Found in the Ancient Basin, in a chamber guarded by the Broken Vessel.",
      "effect": "Beat ethereal wings to double-jump in midair.",
      "summary": "Adds a double-jump that can be combined with the dash to reach almost anywhere. Required for the late-game traversal puzzles.",
      "loreQuote": "Wings of ethereal matter shimmering in the dark—granting a vital second mid-air jump to dodge sweeps.",
      "loreSource": "Ancient Artifact",
      "upgradeOf": null,
      "upgradesTo": null,
      "image": "./assets/skills/monarch-wings.webp"
    },
    {
      "id": "mothwing-cloak",
      "name": "Mothwing Cloak",
      "category": "skill",
      "skillType": "Movement",
      "soulCost": 0,
      "damage": "Dash Mobility",
      "areaId": "greenpath",
      "areaName": "Greenpath",
      "subArea": null,
      "acquisition": "Defeat Hornet in Greenpath.",
      "effect": "Dash forward through the air.",
      "summary": "Grants a short horizontal dash on cooldown. Foundational mobility — required to cross most gaps in Greenpath and beyond.",
      "loreQuote": "Cloak spun from mothwing thread. Allows the bearer to dash quickly along the ground or through the air.",
      "loreSource": "Ancient Artifact",
      "upgradeOf": null,
      "upgradesTo": "shade-cloak",
      "image": "./assets/skills/mothwing-cloak.webp"
    },
    {
      "id": "shade-cloak",
      "name": "Shade Cloak",
      "category": "skill",
      "skillType": "Movement",
      "soulCost": 0,
      "damage": "Invulnerable Dash (1.5s CD)",
      "areaId": "the-abyss",
      "areaName": "The Abyss",
      "subArea": null,
      "acquisition": "Acquired by dashing through the Abyss Shade in the bottom of the Abyss after acquiring the King's Brand.",
      "effect": "Dash through enemies and hazards with brief invulnerability.",
      "summary": "Mothwing Cloak's upgrade. Passes through enemies and hazards. Required to cross Shade Gates throughout Hallownest.",
      "loreQuote": "Cloak formed from the substance of the Abyss. Dash cleanly through enemies and attacks without taking damage.",
      "loreSource": "Ancient Artifact",
      "upgradeOf": "mothwing-cloak",
      "upgradesTo": null,
      "image": "./assets/skills/shade-cloak.webp"
    },
    {
      "id": "awoken-dream-nail",
      "name": "Awoken Dream Nail",
      "category": "skill",
      "skillType": "Dream Tool",
      "soulCost": 0,
      "damage": "1800 Essence",
      "areaId": "resting-grounds",
      "areaName": "Resting Grounds",
      "subArea": "Spirits' Glade",
      "acquisition": "Awarded by the Seer in Spirit's Glade after collecting 1,800 dream essence.",
      "effect": "Charges faster and pierces the veil of higher dreams.",
      "summary": "Upgraded Dream Nail granted by the Seer after collecting 1800 essence. Required to enter the White Palace and to dream into bosses for the Hall of Gods.",
      "loreQuote": "Awakened by the Seer's final gift, able to pierce even the guarded memories of the White Palace.",
      "loreSource": "Ancient Artifact",
      "upgradeOf": "dream-nail",
      "upgradesTo": null,
      "image": "./assets/skills/awoken-dream-nail.webp"
    },
    {
      "id": "dream-gate",
      "name": "Dream Gate",
      "category": "skill",
      "skillType": "Dream Tool",
      "soulCost": 1,
      "damage": "Essence Teleport",
      "areaId": "resting-grounds",
      "areaName": "Resting Grounds",
      "subArea": "Spirits' Glade",
      "acquisition": "Purchased from the Seer for 600 dream essence in Spirit's Glade.",
      "effect": "Place a portable warp point that the Knight can return to at any time.",
      "summary": "Plant a dream-gate marker anywhere in Hallownest, then warp back from any bench or rest spot. Cuts hours off of late-game backtracking.",
      "loreQuote": "Leave a shimmering Dreamgate anchor and warp back instantly—indispensable before tough boss runs.",
      "loreSource": "Ancient Artifact",
      "upgradeOf": null,
      "upgradesTo": null,
      "image": "./assets/skills/dream-gate.webp"
    },
    {
      "id": "dream-nail",
      "name": "Dream Nail",
      "category": "skill",
      "skillType": "Dream Tool",
      "soulCost": 0,
      "damage": "+33 Soul (+66 w/ Dream Wielder)",
      "areaId": "resting-grounds",
      "areaName": "Resting Grounds",
      "subArea": "Spirits' Glade",
      "acquisition": "Awoken from the Seer's hand in Spirit's Glade.",
      "effect": "Cut through the veil of dreams. Drains SOUL from enemies.",
      "summary": "A second nail used to read inner thoughts, harvest dream essence, and open Dream Gates. Drains 33 SOUL per hit on enemies.",
      "loreQuote": "Cut through the veil between waking and dream. Strikes yield generous Soul and pierce hidden minds.",
      "loreSource": "Ancient Artifact",
      "upgradeOf": null,
      "upgradesTo": "awoken-dream-nail",
      "image": "./assets/skills/dream-nail.webp"
    }
  ]
};
})(window);
