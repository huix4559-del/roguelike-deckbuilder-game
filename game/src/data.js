// Lantern of the Flooded Hour — all names, cards, foes and drawings are original to this game.

export const CARDS = {
  jab:      {name:"Lantern Jab", type:"Attack", rarity:"common", cost:1, icon:"lantern", text:"Deal 7 damage.", dmg:7},
  brace:    {name:"Brace the Door", type:"Skill", rarity:"common", cost:1, icon:"shield", text:"Gain 7 Block.", block:7},
  ember:    {name:"Ember Toss", type:"Attack", rarity:"common", cost:0, icon:"flame", text:"Deal 4 damage. Apply 2 Burn.", dmg:4, burn:2},
  tidestep: {name:"Tide-Step", type:"Skill", rarity:"common", cost:1, icon:"wave", text:"Gain 5 Block. Draw 1 card.", block:5, draw:1},
  bellstrike:{name:"Bell-Strike", type:"Attack", rarity:"common", cost:1, icon:"bell", text:"Deal 6 damage. If the foe intends to attack, deal 5 more.", dmg:6, bonusVsAttack:5},
  oilskin:  {name:"Oilskin Coat", type:"Skill", rarity:"common", cost:1, icon:"coat", text:"Gain 9 Block.", block:9},
  silt:     {name:"Silt in the Eyes", type:"Skill", rarity:"common", cost:1, icon:"silt", text:"Apply 2 Dim and 1 Soaked.", dim:2, soaked:1},
  chain:    {name:"Mooring Chain", type:"Attack", rarity:"common", cost:1, icon:"chain", text:"Deal 5 damage to ALL foes.", dmg:5, all:true},
  secondwind:{name:"Second Wick", type:"Skill", rarity:"uncommon", cost:1, icon:"wick", text:"Gain 1 Energy. Draw 2 cards.", energy:1, draw:2},
  prism:    {name:"Prism Flare", type:"Attack", rarity:"uncommon", cost:2, icon:"prism", text:"Deal 14 damage. Apply 1 Soaked.", dmg:14, soaked:1},
  drownbell:{name:"Drowned Bell", type:"Attack", rarity:"uncommon", cost:2, icon:"bell", text:"Deal 10 damage to ALL foes.", dmg:10, all:true},
  mothwing: {name:"Mothwing Veil", type:"Skill", rarity:"uncommon", cost:1, icon:"moth", text:"Gain 4 Block. Draw 2 cards.", block:4, draw:2},
  kindle:   {name:"Kindled Heart", type:"Power", rarity:"uncommon", cost:1, icon:"heart", text:"Gain 1 Might. At the start of your turn, gain 3 Block.", might:1, power:"kindled"},
  reservoir:{name:"Oil Reservoir", type:"Power", rarity:"rare", cost:2, icon:"oil", text:"At the start of your turn, gain 1 Energy.", power:"reservoir"},
  resonance:{name:"Bell Resonance", type:"Power", rarity:"rare", cost:1, icon:"bell", text:"Whenever you gain Block, deal 3 damage to a random foe.", power:"resonance"},
  hourhand: {name:"Hour-Hand Slash", type:"Attack", rarity:"rare", cost:2, icon:"clock", text:"Deal 9 damage twice.", dmg:9, hits:2},
  floodgate:{name:"Open the Floodgate", type:"Attack", rarity:"rare", cost:3, icon:"wave", text:"Deal 18 damage to ALL foes. Apply 1 Soaked to ALL.", dmg:18, all:true, soaked:1},
  lighthouse:{name:"Lighthouse Beam", type:"Attack", rarity:"rare", cost:3, icon:"beam", text:"Deal 26 damage. Apply 3 Burn.", dmg:26, burn:3},
  keepersoath:{name:"Keeper's Oath", type:"Skill", rarity:"rare", cost:2, icon:"key", text:"Gain 16 Block. Heal 4.", block:16, heal:4},
  lowtide:  {name:"Low-Tide Feint", type:"Attack", rarity:"uncommon", cost:0, icon:"wave", text:"Deal 5 damage. Draw 1 card.", dmg:5, draw:1},
  geargrind:{name:"Geargrind", type:"Attack", rarity:"uncommon", cost:1, icon:"gear", text:"Deal 4 damage 3 times.", dmg:4, hits:3},
  moonwater:{name:"Moonwater Draught", type:"Skill", rarity:"uncommon", cost:1, icon:"moon", text:"Heal 7. Exhaust.", heal:7, exhaust:true},
  stormlantern:{name:"Storm Lantern", type:"Attack", rarity:"rare", cost:2, icon:"lantern", text:"Deal 12 damage. Gain 8 Block.", dmg:12, block:8},
  undertow: {name:"Undertow", type:"Skill", rarity:"common", cost:0, icon:"wave", text:"Apply 2 Soaked. Exhaust.", soaked:2, exhaust:true},
};
export const CARD_IDS = Object.keys(CARDS);

export const ENEMIES = {
  hound:  {name:"Silt Hound", hp:34, kind:"hound", moves:[["atk",8],["atk",6],["buff",2,"Might"],["atk",11]]},
  moth:   {name:"Bell Moth", hp:28, kind:"moth", moves:[["atk",6],["debuff",1,"Dim"],["atk",9],["def",8]]},
  wright: {name:"Drowned Gearwright", hp:46, kind:"wright", moves:[["def",10],["atk",10],["buff",2,"Might"],["atk",13]]},
  choir:  {name:"Rust Choir Acolyte", hp:38, kind:"choir", moves:[["debuff",1,"Dim"],["atk",9],["atk",7],["buff",3,"Might"]]},
  leech:  {name:"Hour Leech", hp:30, kind:"leech", moves:[["atk",7],["atk",7],["def",7],["atk",12]]},
  warden: {name:"Flood Warden", hp:62, kind:"warden", moves:[["atk",12],["def",12],["atk",9],["buff",2,"Might"],["atk",16]]},
  keeper: {name:"The Sunken Keeper", hp:78, kind:"keeper", moves:[["atk",13],["debuff",1,"Dim"],["def",14],["atk",18],["buff",3,"Might"]]},
  boss:   {name:"Chronowhale, the Last Bell", hp:150, kind:"boss", moves:[["atk",15],["def",16],["atk",11],["buff",3,"Might"],["atk",21],["debuff",1,"Dim"]]},
};

export const RELICS = {
  wick:    {name:"Brass Wick", icon:"🪔", text:"Heal 2 after each battle."},
  tideglass:{name:"Tideglass Charm", icon:"🔮", text:"+10 Max HP. Heal 10 now."},
  mothcharm:{name:"Mothwing Charm", icon:"🦋", text:"Draw 1 extra card on turn 1."},
  ironbell:{name:"Iron Handbell", icon:"🔔", text:"Start each battle with 6 Block."},
  oilflask:{name:"Bottomless Oil Flask", icon:"🧴", text:"Start each battle with 1 extra Energy."},
  mooncoin:{name:"Moonwater Coin", icon:"🌙", text:"Gain 25% more gold."},
};

const ICONS = {
  lantern:'<rect x="42" y="18" width="16" height="8" rx="3" fill="#7a4d08"/><path d="M34 30h32l-4 40H38z" fill="#2b1a02"/><path d="M39 34h22l-2.5 31h-17z" fill="#ffd873"/><ellipse cx="50" cy="50" rx="6" ry="11" fill="#ff9a3c"/><ellipse cx="50" cy="54" rx="3" ry="6" fill="#fff3d0"/>',
  shield:'<path d="M50 12l28 10v24c0 22-13 34-28 42C35 80 22 68 22 46V22z" fill="#9fd8ff" stroke="#14564e" stroke-width="4"/><path d="M50 22v54M32 32c6 18 12 28 18 36 6-8 12-18 18-36" fill="none" stroke="#14564e" stroke-width="4"/>',
  flame:'<path d="M50 8c8 18 24 26 24 46a24 24 0 1 1-48 0c0-12 7-18 12-28 2 8 6 12 10 14C44 28 46 16 50 8z" fill="#ff7a2f"/><path d="M50 38c5 9 12 13 12 22a12 12 0 1 1-24 0c0-8 6-13 12-22z" fill="#ffd873"/>',
  wave:'<path d="M6 62c14-16 28-16 42 0s28 16 42 0v26H6z" fill="#39d0c4"/><path d="M6 44c14-16 28-16 42 0s28 16 42 0" fill="none" stroke="#bdf3ec" stroke-width="6" stroke-linecap="round"/><circle cx="74" cy="22" r="11" fill="#ffe9a8"/>',
  bell:'<path d="M50 14a26 26 0 0 1 26 26c0 18 5 24 10 30H14c5-6 10-12 10-30a26 26 0 0 1 26-26z" fill="#f2c14e" stroke="#7a4d08" stroke-width="4"/><circle cx="50" cy="80" r="8" fill="#b97a1e"/><path d="M38 34a14 14 0 0 1 10-12" stroke="#fff3d0" stroke-width="5" fill="none" stroke-linecap="round"/>',
  coat:'<path d="M36 14h28l14 22-12 8v40H34V44L22 36z" fill="#f2c14e" stroke="#7a4d08" stroke-width="4"/><path d="M50 14v70" stroke="#7a4d08" stroke-width="4"/>',
  silt:'<ellipse cx="50" cy="50" rx="38" ry="22" fill="#fff3d0"/><circle cx="50" cy="50" r="15" fill="#3a2a12"/><circle cx="50" cy="50" r="7" fill="#0a1420"/><path d="M20 34l-8-12M50 28V12M80 34l8-12" stroke="#c9a45c" stroke-width="5" stroke-linecap="round"/>',
  chain:'<g fill="none" stroke="#cbd5e1" stroke-width="7"><ellipse cx="32" cy="38" rx="18" ry="12" transform="rotate(-35 32 38)"/><ellipse cx="56" cy="56" rx="18" ry="12" transform="rotate(-35 56 56)"/><ellipse cx="76" cy="74" rx="15" ry="10" transform="rotate(-35 76 74)"/></g>',
  wick:'<rect x="30" y="46" width="40" height="38" rx="6" fill="#f4e3bb"/><path d="M50 12c7 12 12 17 12 25a12 12 0 1 1-24 0c0-8 5-13 12-25z" fill="#ff9a3c"/>',
  prism:'<path d="M50 12l34 64H16z" fill="#a5f3fc" opacity=".9"/><path d="M8 44h30M62 44l30-14M62 56l32 4M62 68l28 16" stroke="#ffe27a" stroke-width="5" stroke-linecap="round"/>',
  moth:'<ellipse cx="28" cy="42" rx="24" ry="15" fill="#c4b5fd" transform="rotate(-28 28 42)"/><ellipse cx="72" cy="42" rx="24" ry="15" fill="#c4b5fd" transform="rotate(28 72 42)"/><ellipse cx="34" cy="66" rx="17" ry="11" fill="#8a63c9" transform="rotate(24 34 66)"/><ellipse cx="66" cy="66" rx="17" ry="11" fill="#8a63c9" transform="rotate(-24 66 66)"/><ellipse cx="50" cy="54" rx="7" ry="24" fill="#2c1452"/><circle cx="50" cy="30" r="8" fill="#2c1452"/>',
  heart:'<path d="M50 84C20 62 14 44 14 32A18 18 0 0 1 50 24a18 18 0 0 1 36 8c0 12-6 30-36 52z" fill="#ff5a5a"/><ellipse cx="50" cy="48" rx="7" ry="13" fill="#ffd873"/>',
  oil:'<path d="M42 12h16v14l10 12v44a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8V38l10-12z" fill="#7c4a12"/><path d="M32 56h36v26a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8z" fill="#f2c14e"/>',
  clock:'<circle cx="50" cy="50" r="38" fill="#f4e3bb" stroke="#7a4d08" stroke-width="5"/><path d="M50 50V24M50 50l20 12" stroke="#331d02" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#b97a1e"/>',
  beam:'<path d="M18 84l14-58h14l8 58z" fill="#e8eef2"/><path d="M18 62h30M22 44h24" stroke="#c62f3b" stroke-width="8"/><path d="M46 26l48-16v30z" fill="#ffe27a" opacity=".85"/>',
  key:'<circle cx="34" cy="36" r="20" fill="none" stroke="#f2c14e" stroke-width="9"/><path d="M48 50l34 34M70 72l12-12M80 82l10-10" stroke="#f2c14e" stroke-width="9" stroke-linecap="round"/>',
  gear:'<g fill="#94a3b8"><circle cx="50" cy="50" r="27"/><path d="M44 8h12v18H44zM44 74h12v18H44zM8 44h18v12H8zM74 44h18v12H74zM20 20l9-9 12 13-9 9zM68 76l9-9 13 13-9 9zM80 20l9 9-13 12-9-9zM32 76l-9 9-13-13 9-9z"/></g><circle cx="50" cy="50" r="12" fill="#0a2236"/>',
  moon:'<path d="M66 10a40 40 0 1 0 24 58A32 32 0 0 1 66 10z" fill="#fde68a"/><circle cx="76" cy="28" r="4" fill="#fff3d0"/><circle cx="86" cy="46" r="3" fill="#fff3d0"/>',
};
export function cardArt(icon){
  const hues={lantern:"#3a2403",flame:"#431407",wave:"#063b4a",bell:"#3a2a05",shield:"#0b3540",prism:"#1e1b4b",moth:"#2c1452",clock:"#33240a"};
  const bg=hues[icon]||"#102a3d";
  return `<svg viewBox="-32 0 164 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect x="-32" width="164" height="100" fill="${bg}"/>
    <circle cx="50" cy="48" r="40" fill="#ffffff" opacity=".10"/>
    <path d="M0 86c16-10 32-10 48 0s34 10 52 0v14H0z" fill="#39d0c4" opacity=".35"/>
    ${ICONS[icon]||ICONS.lantern}</svg>`;
}

export function playerArt(){
  return `<svg viewBox="0 0 200 240" width="100%" aria-label="Wren, the lantern-keeper">
   <ellipse cx="100" cy="226" rx="62" ry="12" fill="#000" opacity=".45"/>
   <path d="M100 26c34 0 50 30 54 74l10 118H36L46 100c4-44 20-74 54-74z" fill="#173f4f"/>
   <path d="M100 26c34 0 50 30 54 74l4 46c-18 12-38 18-58 18s-40-6-58-18l4-46c4-44 20-74 54-74z" fill="#1f5a68"/>
   <path d="M100 40c22 0 34 18 36 42-10 14-22 20-36 20s-26-6-36-20c2-24 14-42 36-42z" fill="#0b2233"/>
   <ellipse cx="100" cy="74" rx="20" ry="24" fill="#f0c297"/>
   <path d="M78 66c6-18 38-18 44 0-8-6-36-6-44 0z" fill="#3a2410"/>
   <circle cx="92" cy="74" r="3" fill="#241505"/><circle cx="108" cy="74" r="3" fill="#241505"/>
   <path d="M92 90c5 4 11 4 16 0" stroke="#8a5a2b" stroke-width="3" fill="none" stroke-linecap="round"/>
   <path d="M58 122c-16 14-24 34-26 58" stroke="#173f4f" stroke-width="20" fill="none" stroke-linecap="round"/>
   <path d="M142 118c20 6 32 18 38 36" stroke="#1f5a68" stroke-width="20" fill="none" stroke-linecap="round"/>
   <path d="M180 154v14" stroke="#7a4d08" stroke-width="5"/>
   <circle cx="180" cy="188" r="34" fill="#ffca55" opacity=".28"/>
   <rect x="164" y="166" width="32" height="8" rx="3" fill="#7a4d08"/>
   <path d="M162 176h36l-4 42h-28z" fill="#2b1a02"/>
   <path d="M167 180h26l-3 34h-20z" fill="#ffd873"/>
   <ellipse cx="180" cy="197" rx="6" ry="11" fill="#ff9a3c"/>
   <path d="M64 150h72l-4 20H68z" fill="#f2c14e" opacity=".9"/>
   <circle cx="100" cy="160" r="8" fill="#0b2233"/><path d="M100 160v-6M100 160l5 3" stroke="#ffe9a8" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
}

const ENEMY_ART = {
  hound:`<ellipse cx="100" cy="150" rx="66" ry="42" fill="#4a5d3a"/><path d="M138 118l42-24 10 30-30 26z" fill="#5d7347"/>
    <path d="M150 92l-6-34 26 20M176 96l16-28 8 34" fill="#39482c"/><circle cx="168" cy="116" r="6" fill="#ffd873"/>
    <path d="M176 132l14 4-12 8M158 140l10 8-14 4" fill="#f4e3bb"/><path d="M52 178v34M84 186v30M126 184v30M152 170v36" stroke="#39482c" stroke-width="15" stroke-linecap="round"/>
    <path d="M38 138c-24-6-34-24-32-44" stroke="#4a5d3a" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M70 112c14-10 34-12 50-4l-8 16c-14-6-30-5-42 2z" fill="#7fa05c"/>`,
  moth:`<ellipse cx="52" cy="92" rx="52" ry="30" fill="#c4b5fd" transform="rotate(-26 52 92)"/>
    <ellipse cx="148" cy="92" rx="52" ry="30" fill="#c4b5fd" transform="rotate(26 148 92)"/>
    <ellipse cx="62" cy="146" rx="38" ry="22" fill="#8a63c9" transform="rotate(24 62 146)"/>
    <ellipse cx="138" cy="146" rx="38" ry="22" fill="#8a63c9" transform="rotate(-24 138 146)"/>
    <circle cx="46" cy="84" r="13" fill="#f2c14e"/><circle cx="154" cy="84" r="13" fill="#f2c14e"/>
    <ellipse cx="100" cy="126" rx="17" ry="58" fill="#2c1452"/><circle cx="100" cy="62" r="19" fill="#3b1d66"/>
    <circle cx="93" cy="60" r="4" fill="#ffd873"/><circle cx="107" cy="60" r="4" fill="#ffd873"/>
    <path d="M88 46C76 28 62 20 46 18M112 46c12-18 26-26 42-28" stroke="#c4b5fd" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M100 150c-8 22-6 36 0 52 6-16 8-30 0-52z" fill="#f2c14e"/>`,
  wright:`<rect x="58" y="86" width="84" height="96" rx="18" fill="#5b6b7a"/><rect x="70" y="100" width="60" height="44" rx="10" fill="#33424f"/>
    <circle cx="100" cy="122" r="17" fill="#f2c14e"/><path d="M100 122v-12M100 122l9 6" stroke="#331d02" stroke-width="4" stroke-linecap="round"/>
    <rect x="64" y="34" width="72" height="58" rx="16" fill="#71879a"/><circle cx="86" cy="62" r="8" fill="#7dd3fc"/><circle cx="114" cy="62" r="8" fill="#7dd3fc"/>
    <rect x="82" y="78" width="36" height="6" rx="3" fill="#22303c"/><path d="M58 104L22 146M142 104l38-30" stroke="#5b6b7a" stroke-width="19" stroke-linecap="round"/>
    <path d="M180 74l16-22M180 74l24 4" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
    <path d="M76 182v34M124 182v34" stroke="#46586a" stroke-width="19" stroke-linecap="round"/>
    <circle cx="100" cy="26" r="13" fill="#f2c14e"/><path d="M100 39v-6" stroke="#7a4d08" stroke-width="5"/>`,
  choir:`<path d="M100 22c36 0 52 34 56 82l8 112H36l8-112c4-48 20-82 56-82z" fill="#5a2436"/>
    <path d="M100 38c24 0 38 20 40 48-12 15-25 22-40 22s-28-7-40-22c2-28 16-48 40-48z" fill="#1c0d16"/>
    <ellipse cx="100" cy="76" rx="19" ry="23" fill="#e8d8c8"/><circle cx="92" cy="74" r="3.5" fill="#1c0d16"/><circle cx="108" cy="74" r="3.5" fill="#1c0d16"/>
    <ellipse cx="100" cy="92" rx="6" ry="9" fill="#5a2436"/>
    <path d="M52 132c-14 20-18 42-16 66M148 132c14 20 18 42 16 66" stroke="#5a2436" stroke-width="18" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="152" r="22" fill="#f2c14e"/><path d="M100 138v14l10 7" stroke="#331d02" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M64 196h72" stroke="#c98a3c" stroke-width="7" stroke-linecap="round"/>`,
  leech:`<path d="M34 196c-6-70 22-140 66-164 44 24 72 94 66 164-44 16-88 16-132 0z" fill="#2e7d6b"/>
    <path d="M58 190c-2-54 16-108 42-132 26 24 44 78 42 132-28 10-56 10-84 0z" fill="#39a58c"/>
    <ellipse cx="100" cy="86" rx="26" ry="32" fill="#123c33"/><circle cx="90" cy="78" r="5" fill="#ffd873"/><circle cx="110" cy="78" r="5" fill="#ffd873"/>
    <path d="M84 104c10 8 22 8 32 0l-6 14H90z" fill="#f4e3bb"/>
    <path d="M40 150c-18 4-28 16-30 32M160 150c18 4 28 16 30 32" stroke="#2e7d6b" stroke-width="13" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="152" r="16" fill="#f2c14e" opacity=".9"/>`,
  warden:`<ellipse cx="100" cy="138" rx="72" ry="58" fill="#31556e"/><path d="M36 116a72 58 0 0 1 128 0c-20 14-42 20-64 20s-44-6-64-20z" fill="#47748f"/>
    <circle cx="78" cy="104" r="8" fill="#ffd873"/><circle cx="122" cy="104" r="8" fill="#ffd873"/>
    <path d="M70 132c18 12 42 12 60 0" stroke="#0e2a3a" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M34 138C10 128 2 104 10 82c20 2 34 16 40 36M166 138c24-10 32-34 24-56-20 2-34 16-40 36" fill="#c96a3c"/>
    <path d="M56 190l-14 26M92 196l-4 24M126 194l8 24M152 182l20 22" stroke="#31556e" stroke-width="14" stroke-linecap="round"/>
    <path d="M100 44l14 30H86z" fill="#f2c14e"/><rect x="82" y="72" width="36" height="10" rx="4" fill="#7a4d08"/>`,
  keeper:`<path d="M100 16c40 0 58 38 62 92l10 112H28L38 108c4-54 22-92 62-92z" fill="#243b4a"/>
    <path d="M100 34c26 0 40 22 42 52-12 16-26 24-42 24s-30-8-42-24c2-30 16-52 42-52z" fill="#071521"/>
    <ellipse cx="100" cy="74" rx="20" ry="25" fill="#cfe0da"/><circle cx="92" cy="72" r="4" fill="#39d0c4"/><circle cx="108" cy="72" r="4" fill="#39d0c4"/>
    <path d="M88 94c8 5 16 5 24 0" stroke="#31556e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M44 128L14 178M156 128l34 30" stroke="#243b4a" stroke-width="20" stroke-linecap="round"/>
    <circle cx="192" cy="168" r="30" fill="#39d0c4" opacity=".25"/><rect x="178" y="146" width="28" height="7" rx="3" fill="#31556e"/>
    <path d="M176 155h32l-4 38h-24z" fill="#0b2233"/><path d="M181 159h22l-3 30h-16z" fill="#7dd3fc"/>
    <circle cx="100" cy="158" r="24" fill="#0e2a3a" stroke="#f2c14e" stroke-width="4"/><path d="M100 158V142M100 158l12 8" stroke="#ffe9a8" stroke-width="4" stroke-linecap="round"/>`,
  boss:`<path d="M18 150c10-64 62-112 118-108 34 2 52 22 52 48 0 20-12 34-30 42l28 34c-44 30-118 26-156-8z" fill="#2a4a6e"/>
    <path d="M30 148c14-48 58-84 104-82 26 1 40 14 40 32 0 14-9 24-22 30l18 24c-38 22-102 18-134-8z" fill="#3d6a94"/>
    <circle cx="150" cy="102" r="9" fill="#ffd873"/><circle cx="150" cy="102" r="4" fill="#331d02"/>
    <path d="M118 140c16 10 36 10 52-2l-10 18c-12 6-28 5-40-2z" fill="#f4e3bb"/>
    <path d="M52 96C34 66 36 36 56 14c8 26 24 42 46 50-20 6-36 16-50 32z" fill="#31556e"/>
    <path d="M66 176c-12 22-30 34-54 38 10-22 26-38 48-48z" fill="#31556e"/>
    <circle cx="92" cy="104" r="30" fill="#f4e3bb" stroke="#7a4d08" stroke-width="5"/>
    <path d="M92 104V82M92 104l16 10" stroke="#331d02" stroke-width="5" stroke-linecap="round"/>
    <path d="M92 64a14 14 0 0 1 14 14c0 10 3 13 6 17H72c3-4 6-7 6-17a14 14 0 0 1 14-14z" fill="#f2c14e" stroke="#7a4d08" stroke-width="3"/>
    <path d="M40 196c30 12 76 12 112-2" stroke="#7dd3fc" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`,
};
export function enemyArt(kind){
  return `<svg viewBox="0 0 200 230" width="100%" aria-hidden="true">
    <ellipse cx="100" cy="216" rx="66" ry="12" fill="#000" opacity=".45"/>
    ${ENEMY_ART[kind]||ENEMY_ART.hound}</svg>`;
}
export function towerArt(){
  return `<svg viewBox="0 0 420 520" aria-hidden="true">
   <circle cx="358" cy="64" r="34" fill="#fde68a"/><circle cx="358" cy="64" r="54" fill="#fde68a" opacity=".18"/>
   <path d="M150 500V150l60-74 60 74v350z" fill="#0e2a3a"/>
   <path d="M132 158l78-96 78 96z" fill="#173f4f"/>
   <circle cx="210" cy="196" r="52" fill="#f4e3bb" stroke="#7a4d08" stroke-width="7"/>
   <path d="M210 196v-36M210 196l26 16" stroke="#331d02" stroke-width="7" stroke-linecap="round"/>
   <g fill="#ffd873"><rect x="188" y="286" width="20" height="34" rx="9"/><rect x="226" y="286" width="20" height="34" rx="9"/>
   <rect x="188" y="348" width="20" height="34" rx="9"/><rect x="226" y="348" width="20" height="34" rx="9"/>
   <rect x="206" y="420" width="24" height="44" rx="11"/></g>
   <path d="M40 500c40-26 80-26 120 0s80 26 120 0 80-26 120 0v20H40z" fill="#146b7d"/>
   <path d="M20 472c36-20 72-20 108 0s72 20 108 0 72-20 108 0" fill="none" stroke="#7dd3fc" stroke-width="6" stroke-linecap="round" opacity=".8"/>
   <g transform="translate(66 330) scale(.62)">${""}</g>
   <circle cx="84" cy="398" r="42" fill="#ffca55" opacity=".3"/>
   <rect x="68" y="368" width="32" height="8" rx="3" fill="#7a4d08"/>
   <path d="M64 378h40l-5 52H69z" fill="#2b1a02"/><path d="M70 383h28l-3 42H73z" fill="#ffd873"/>
   <ellipse cx="84" cy="404" rx="7" ry="13" fill="#ff9a3c"/>
  </svg>`;
}
