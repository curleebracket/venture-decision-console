export const tree = {
  startNodeId: "start",
  nodes: {
    // ─────────────────────────────────────────────────────────────
    // START
    // ─────────────────────────────────────────────────────────────
    start: {
      id: "start",
      type: "singleChoice",
      title: "What kind of hero are you?",
      prompt: "Are you a hero or an anti-hero?",
      help: "Heroes play by the rules. Anti-heroes? Not so much.",
      options: [
        { label: "Hero", value: "hero", next: "hero_style" },
        { label: "Anti-hero", value: "antihero", next: "antihero_style" }
      ]
    },

    // ─────────────────────────────────────────────────────────────
    // HERO PATH
    // ─────────────────────────────────────────────────────────────
    hero_style: {
      id: "hero_style",
      type: "singleChoice",
      title: "Team or Solo",
      prompt: "Do you prefer working with a team or flying solo?",
      options: [
        { label: "Team player", value: "team", next: "hero_team" },
        { label: "Solo", value: "solo", next: "end_spiderman" }
      ]
    },

    hero_team: {
      id: "hero_team",
      type: "singleChoice",
      title: "Your Team",
      prompt: "Which team calls to you?",
      options: [
        { label: "Avengers", value: "avengers", next: "avenger_power" },
        { label: "X-Men", value: "xmen", next: "xmen_role" },
        { label: "Guardians of the Galaxy", value: "guardians", next: "guardian_role" }
      ]
    },

    // ─────────────────────────────────────────────────────────────
    // AVENGERS BRANCH
    // ─────────────────────────────────────────────────────────────
    avenger_power: {
      id: "avenger_power",
      type: "singleChoice",
      title: "Your Edge",
      prompt: "What's your edge in a fight?",
      options: [
        { label: "Tech & gadgets", value: "tech", next: "tech_avenger" },
        { label: "Super-soldier training", value: "soldier", next: "soldier_type" },
        { label: "Raw power", value: "power", next: "power_source" },
        { label: "Stealth & spy skills", value: "spy", next: "combat_range" },
        { label: "Royalty & legacy", value: "royalty", next: "end_blackpanther" }
      ]
    },

    tech_avenger: {
      id: "tech_avenger",
      type: "singleChoice",
      title: "Tech Style",
      prompt: "Do you like to go big or go small?",
      options: [
        { label: "Big — suit up in armor", value: "big", next: "end_ironman" },
        { label: "Small — shrink down and strike", value: "small", next: "end_antman" }
      ]
    },

    soldier_type: {
      id: "soldier_type",
      type: "singleChoice",
      title: "Origin",
      prompt: "Were you born to lead or forged through hardship?",
      options: [
        { label: "Born to lead", value: "born", next: "end_captainamerica" },
        { label: "Forged through hardship", value: "forged", next: "end_wintersoldier" }
      ]
    },

    power_source: {
      id: "power_source",
      type: "singleChoice",
      title: "Power Source",
      prompt: "Where does your power come from?",
      options: [
        { label: "Magic & the mystic arts", value: "magic", next: "end_doctorstrange" },
        { label: "Science gone wild (and rage)", value: "rage", next: "end_hulk" },
        { label: "Divine / cosmic birthright", value: "divine", next: "end_thor" }
      ]
    },

    combat_range: {
      id: "combat_range",
      type: "singleChoice",
      title: "Combat Style",
      prompt: "How do you take down your enemies?",
      options: [
        { label: "Up close and personal", value: "close", next: "end_blackwidow" },
        { label: "From a distance — never miss", value: "ranged", next: "end_hawkeye" }
      ]
    },

    // ─────────────────────────────────────────────────────────────
    // X-MEN BRANCH
    // ─────────────────────────────────────────────────────────────
    xmen_role: {
      id: "xmen_role",
      type: "singleChoice",
      title: "Your Role",
      prompt: "What's your role on the team?",
      options: [
        { label: "Leader — front and center", value: "leader", next: "xmen_leader_style" },
        { label: "Mentor — guide the next generation", value: "mentor", next: "end_professorx" },
        { label: "Powerhouse — raw mutant strength", value: "powerhouse", next: "xmen_powerhouse" },
        { label: "Wild card — unique abilities", value: "wildcard", next: "xmen_wildcard" }
      ]
    },

    xmen_leader_style: {
      id: "xmen_leader_style",
      type: "singleChoice",
      title: "Leadership Style",
      prompt: "How do you lead?",
      options: [
        { label: "Tactical and disciplined", value: "tactical", next: "end_cyclops" },
        { label: "Powerful and inspiring", value: "inspiring", next: "end_storm" }
      ]
    },

    xmen_powerhouse: {
      id: "xmen_powerhouse",
      type: "singleChoice",
      title: "Power Type",
      prompt: "What kind of power do you bring?",
      options: [
        { label: "Mind powers — telepathy and telekinesis", value: "psychic", next: "end_jeangrey" },
        { label: "Brains and brawn combined", value: "brawn", next: "end_beast" }
      ]
    },

    xmen_wildcard: {
      id: "xmen_wildcard",
      type: "singleChoice",
      title: "Your Gift",
      prompt: "What makes you unique?",
      options: [
        { label: "I absorb others' powers with a touch", value: "absorb", next: "end_rogue" },
        { label: "I teleport through shadows", value: "teleport", next: "end_nightcrawler" }
      ]
    },

    // ─────────────────────────────────────────────────────────────
    // GUARDIANS BRANCH
    // ─────────────────────────────────────────────────────────────
    guardian_role: {
      id: "guardian_role",
      type: "singleChoice",
      title: "Team Role",
      prompt: "What's your role on the team?",
      options: [
        { label: "Leader & pilot", value: "leader", next: "end_starlord" },
        { label: "The muscle", value: "muscle", next: "guardian_muscle" },
        { label: "Tech & weapons expert", value: "tech", next: "end_rocket" },
        { label: "The heart & protector", value: "heart", next: "end_groot" }
      ]
    },

    guardian_muscle: {
      id: "guardian_muscle",
      type: "singleChoice",
      title: "Fighting Style",
      prompt: "Do you fight with raw rage or deadly precision?",
      options: [
        { label: "Raw rage — destroy everything", value: "rage", next: "end_drax" },
        { label: "Deadly precision", value: "precision", next: "end_gamora" }
      ]
    },

    // ─────────────────────────────────────────────────────────────
    // ANTI-HERO PATH
    // ─────────────────────────────────────────────────────────────
    antihero_style: {
      id: "antihero_style",
      type: "singleChoice",
      title: "Lone Wolf?",
      prompt: "Do you run with a crew or work alone?",
      options: [
        { label: "I've got a crew (sometimes)", value: "crew", next: "end_wolverine" },
        { label: "Lone wolf all the way", value: "alone", next: "antihero_drive" }
      ]
    },

    antihero_drive: {
      id: "antihero_drive",
      type: "singleChoice",
      title: "Your Drive",
      prompt: "What fuels your fight?",
      options: [
        { label: "Justice (my way)", value: "justice", next: "dark_justice" },
        { label: "Chaos and a good laugh", value: "chaos", next: "end_deadpool" },
        { label: "Supernatural vengeance", value: "supernatural", next: "end_ghostrider" },
        { label: "Survival — me and my symbiote", value: "symbiote", next: "end_venom" }
      ]
    },

    dark_justice: {
      id: "dark_justice",
      type: "singleChoice",
      title: "Your Code",
      prompt: "How far will you go for justice?",
      options: [
        { label: "Whatever it takes — no limits", value: "lethal", next: "end_punisher" },
        { label: "I have a code — I don't cross the line", value: "code", next: "end_daredevil" }
      ]
    },

    // ─────────────────────────────────────────────────────────────
    // END NODES — HEROES (Avengers)
    // ─────────────────────────────────────────────────────────────
    end_spiderman: {
      id: "end_spiderman",
      type: "end",
      title: "Result",
      outcome: "Spider-Man",
      prompt: "With great power comes great responsibility — you're the friendly neighborhood Spider-Man."
    },
    end_ironman: {
      id: "end_ironman",
      type: "end",
      title: "Result",
      outcome: "Iron Man",
      prompt: "Genius, billionaire, playboy, philanthropist — you're Iron Man."
    },
    end_antman: {
      id: "end_antman",
      type: "end",
      title: "Result",
      outcome: "Ant-Man",
      prompt: "Size doesn't matter when you can shrink to victory — you're Ant-Man."
    },
    end_captainamerica: {
      id: "end_captainamerica",
      type: "end",
      title: "Result",
      outcome: "Captain America",
      prompt: "You could do this all day — you're Captain America."
    },
    end_wintersoldier: {
      id: "end_wintersoldier",
      type: "end",
      title: "Result",
      outcome: "Winter Soldier",
      prompt: "Forged by darkness, fighting for redemption — you're the Winter Soldier."
    },
    end_doctorstrange: {
      id: "end_doctorstrange",
      type: "end",
      title: "Result",
      outcome: "Doctor Strange",
      prompt: "Master of the mystic arts and protector of reality — you're Doctor Strange."
    },
    end_hulk: {
      id: "end_hulk",
      type: "end",
      title: "Result",
      outcome: "Hulk",
      prompt: "You're always angry — and that's your secret. You're the Hulk."
    },
    end_thor: {
      id: "end_thor",
      type: "end",
      title: "Result",
      outcome: "Thor",
      prompt: "God of Thunder, worthy of Mjolnir — you're Thor."
    },
    end_blackwidow: {
      id: "end_blackwidow",
      type: "end",
      title: "Result",
      outcome: "Black Widow",
      prompt: "Deadly, resourceful, and always three steps ahead — you're Black Widow."
    },
    end_hawkeye: {
      id: "end_hawkeye",
      type: "end",
      title: "Result",
      outcome: "Hawkeye",
      prompt: "You never miss — you're Hawkeye."
    },
    end_blackpanther: {
      id: "end_blackpanther",
      type: "end",
      title: "Result",
      outcome: "Black Panther",
      prompt: "Wakanda forever — you're the Black Panther."
    },

    // ─────────────────────────────────────────────────────────────
    // END NODES — HEROES (X-Men)
    // ─────────────────────────────────────────────────────────────
    end_cyclops: {
      id: "end_cyclops",
      type: "end",
      title: "Result",
      outcome: "Cyclops",
      prompt: "Eyes on the target, always in control — you're Cyclops, field leader of the X-Men."
    },
    end_storm: {
      id: "end_storm",
      type: "end",
      title: "Result",
      outcome: "Storm",
      prompt: "You command the elements and inspire your team — you're Storm, Omega-level weather goddess."
    },
    end_professorx: {
      id: "end_professorx",
      type: "end",
      title: "Result",
      outcome: "Professor X",
      prompt: "The world's most powerful telepath and a dream of coexistence — you're Professor X."
    },
    end_jeangrey: {
      id: "end_jeangrey",
      type: "end",
      title: "Result",
      outcome: "Jean Grey",
      prompt: "Telepathy, telekinesis, and the Phoenix within — you're Jean Grey."
    },
    end_beast: {
      id: "end_beast",
      type: "end",
      title: "Result",
      outcome: "Beast",
      prompt: "Brilliant mind, incredible strength, and a heart of gold — you're Beast."
    },
    end_rogue: {
      id: "end_rogue",
      type: "end",
      title: "Result",
      outcome: "Rogue",
      prompt: "One touch and their power is yours — you're Rogue, sugar."
    },
    end_nightcrawler: {
      id: "end_nightcrawler",
      type: "end",
      title: "Result",
      outcome: "Nightcrawler",
      prompt: "BAMF! You teleport through shadows with style and faith — you're Nightcrawler."
    },

    // ─────────────────────────────────────────────────────────────
    // END NODES — HEROES (Guardians)
    // ─────────────────────────────────────────────────────────────
    end_starlord: {
      id: "end_starlord",
      type: "end",
      title: "Result",
      outcome: "Star-Lord",
      prompt: "Legendary outlaw (at least in your own mind) — you're Star-Lord."
    },
    end_rocket: {
      id: "end_rocket",
      type: "end",
      title: "Result",
      outcome: "Rocket",
      prompt: "Big guns, small package, bad attitude — you're Rocket."
    },
    end_groot: {
      id: "end_groot",
      type: "end",
      title: "Result",
      outcome: "Groot",
      prompt: "I am Groot. (You're Groot.)"
    },
    end_drax: {
      id: "end_drax",
      type: "end",
      title: "Result",
      outcome: "Drax",
      prompt: "Nothing goes over your head — your reflexes are too fast. You're Drax the Destroyer."
    },
    end_gamora: {
      id: "end_gamora",
      type: "end",
      title: "Result",
      outcome: "Gamora",
      prompt: "The deadliest woman in the galaxy — you're Gamora."
    },

    // ─────────────────────────────────────────────────────────────
    // END NODES — ANTI-HEROES
    // ─────────────────────────────────────────────────────────────
    end_wolverine: {
      id: "end_wolverine",
      type: "end",
      title: "Result",
      outcome: "Wolverine",
      prompt: "Claws out, healing factor on, attitude forever — you're Wolverine."
    },
    end_deadpool: {
      id: "end_deadpool",
      type: "end",
      title: "Result",
      outcome: "Deadpool",
      prompt: "Maximum effort! You're the Merc with a Mouth — Deadpool."
    },
    end_punisher: {
      id: "end_punisher",
      type: "end",
      title: "Result",
      outcome: "Punisher",
      prompt: "Justice without mercy — you're the Punisher."
    },
    end_daredevil: {
      id: "end_daredevil",
      type: "end",
      title: "Result",
      outcome: "Daredevil",
      prompt: "The Devil of Hell's Kitchen, blind but never beaten — you're Daredevil."
    },
    end_ghostrider: {
      id: "end_ghostrider",
      type: "end",
      title: "Result",
      outcome: "Ghost Rider",
      prompt: "Vengeance rides at midnight — you're the Ghost Rider."
    },
    end_venom: {
      id: "end_venom",
      type: "end",
      title: "Result",
      outcome: "Venom",
      prompt: "We are Venom — and so are you."
    }
  }
};
