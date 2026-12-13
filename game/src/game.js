import { CARDS, CARD_IDS, ENEMIES, RELICS, cardArt, playerArt, enemyArt, towerArt } from "./data.js";

const $ = (s, r=document) => r.querySelector(s);
const params = new URLSearchParams(location.search);
const sleep = ms => new Promise(r => setTimeout(r, ms));
function mulberry(seed){ let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0;
  let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

let G = null;
function newRun(seed){
  const rng = mulberry(seed);
  G = { seed, rng, screen:"title", sound:true, overlay:null, overlayMode:"view",
    player:{ hp:72, maxhp:72, gold:99, relics:["wick"],
      deck:["jab","jab","jab","jab","brace","brace","brace","ember","tidestep","bellstrike"].map(id=>({id,up:false})) },
    map:null, current:null, visited:new Set(), floor:0,
    stats:{ battles:0, cardsPlayed:0, damageDealt:0, goldEarned:0, rooms:0 },
    combat:null, reward:null, shop:null, event:null, message:"" };
  G.map = buildMap(rng);
  return G;
}
const ri = (a,b) => a + Math.floor(G.rng() * (b - a + 1));
const pick = arr => arr[Math.floor(G.rng() * arr.length)];
function shuffle(arr){ for(let i=arr.length-1;i>0;i--){ const j=Math.floor(G.rng()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]]; } return arr; }
const hasRelic = id => G.player.relics.includes(id);

/* ---------- map ---------- */
function buildMap(rng){
  const counts=[3,2,3,3,2,3,2,1]; const rows=[]; let id=0;
  const typePool=shuffleWith(rng,["battle","battle","event","battle","elite","shop","battle","rest","battle","event","battle","elite","rest","battle","shop","battle","elite","rest"]);
  let ti=0;
  counts.forEach((n,row)=>{
    const nodes=[];
    for(let col=0;col<n;col++){
      let type;
      if(row===7) type="boss";
      else if(row===0) type="battle";
      else if(row===6) type=col===0?"rest":"elite";
      else type=typePool[ti++ % typePool.length];
      const spread = n===1?50: 18 + col*(64/(n-1));
      nodes.push({ id:id++, row, col, type,
        x: spread + (row===7?0:(rng()*8-4)),
        y: 90 - row*11.2 + (rng()*2.4-1.2), edges:[] });
    }
    rows.push(nodes);
  });
  for(let r=0;r<rows.length-1;r++){
    for(const node of rows[r]){
      const sorted=[...rows[r+1]].sort((a,b)=>Math.abs(a.x-node.x)-Math.abs(b.x-node.x));
      node.edges.push(sorted[0].id);
      if(sorted[1] && rng()<0.55) node.edges.push(sorted[1].id);
    }
    for(const next of rows[r+1]){
      if(!rows[r].some(n=>n.edges.includes(next.id))){
        const nearest=[...rows[r]].sort((a,b)=>Math.abs(a.x-next.x)-Math.abs(b.x-next.x))[0];
        nearest.edges.push(next.id);
      }
    }
  }
  return { rows, nodes: rows.flat() };
}
function shuffleWith(rng,arr){ for(let i=arr.length-1;i>0;i--){ const j=Math.floor(rng()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]]; } return arr; }
const nodeById = id => G.map.nodes.find(n=>n.id===id);
function availableNodes(){
  if(G.current===null) return G.map.rows[0];
  const cur=nodeById(G.current);
  return cur.edges.map(nodeById).filter(n=>!G.visited.has(n.id));
}

/* ---------- audio (WebAudio, no assets) ---------- */
let actx=null;
function tone(freq,dur=0.12,type="sine",gain=0.06,when=0){
  if(!G.sound) return;
  try{
    actx = actx || new (window.AudioContext||window.webkitAudioContext)();
    if(actx.state==="suspended") actx.resume();
    const o=actx.createOscillator(), g=actx.createGain(), t=actx.currentTime+when;
    o.type=type; o.frequency.setValueAtTime(freq,t);
    g.gain.setValueAtTime(gain,t); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t+dur+0.02);
  }catch(e){ /* audio is optional */ }
}
const sfx={
  click:()=>tone(660,.07,"triangle",.04),
  card:()=>{tone(523,.1,"triangle",.05);tone(784,.12,"triangle",.04,.06);},
  hit:()=>tone(140,.16,"sawtooth",.07),
  block:()=>tone(330,.12,"square",.035),
  hurt:()=>tone(196,.2,"sawtooth",.06),
  coin:()=>{tone(988,.09,"square",.035);tone(1319,.14,"square",.035,.07);},
  win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,"triangle",.06,i*.13)),
  lose:()=>[392,330,262,196].forEach((f,i)=>tone(f,.3,"triangle",.06,i*.18)),
};

/* ---------- cards ---------- */
function cardVals(inst){
  const d=CARDS[inst.id], up=inst.up?1:0;
  return { ...d, dmg:d.dmg?d.dmg+3*up:0, block:d.block?d.block+3*up:0, heal:d.heal?d.heal+3*up:0 };
}
function cardText(inst){
  const v=cardVals(inst), p=[];
  if(v.dmg) p.push(`Deal ${v.dmg} damage${v.hits?` ${v.hits} times`:""}${v.all?" to ALL foes":""}.`);
  if(v.bonusVsAttack) p.push(`If the foe intends to attack, deal ${v.bonusVsAttack} more.`);
  if(v.block) p.push(`Gain ${v.block} Block.`);
  if(v.burn) p.push(`Apply ${v.burn} Burn${v.all?" to ALL":""}.`);
  if(v.soaked) p.push(`Apply ${v.soaked} Soaked${v.all?" to ALL":""}.`);
  if(v.dim) p.push(`Apply ${v.dim} Dim.`);
  if(v.might) p.push(`Gain ${v.might} Might.`);
  if(v.energy) p.push(`Gain ${v.energy} Energy.`);
  if(v.draw) p.push(`Draw ${v.draw} card${v.draw>1?"s":""}.`);
  if(v.heal) p.push(`Heal ${v.heal}.`);
  if(v.power==="kindled") p.push("At the start of your turn, gain 3 Block.");
  if(v.power==="reservoir") p.push("At the start of your turn, gain 1 Energy.");
  if(v.power==="resonance") p.push("Whenever you gain Block, deal 3 damage to a random foe.");
  if(v.exhaust) p.push("Exhaust.");
  return p.join(" ");
}
function randomCardId(elite=false){
  const roll=G.rng();
  const want = elite ? (roll<0.42?"rare":roll<0.85?"uncommon":"common")
                     : (roll<0.10?"rare":roll<0.45?"uncommon":"common");
  const pool=CARD_IDS.filter(id=>CARDS[id].rarity===want);
  return pick(pool.length?pool:CARD_IDS);
}
function cardHTML(inst, opts={}){
  const d=CARDS[inst.id];
  const cls=["card",d.type.toLowerCase(),d.rarity,opts.cls||""].join(" ");
  return `<div class="${cls}" ${opts.attrs||""} role="button" tabindex="0" aria-label="${d.name}">
    <div class="cost">${d.cost}</div>
    <h4>${d.name}${inst.up?" +":""}</h4>
    <div class="art">${cardArt(d.icon)}</div>
    <div class="type">${d.rarity.toUpperCase()} · ${d.type.toUpperCase()}</div>
    <p>${cardText(inst)}</p>
    ${opts.key?`<div class="key">${opts.key}</div>`:""}
    ${opts.price!==undefined?`<div class="price">◉ ${opts.price} gold</div>`:""}
  </div>`;
}

/* ---------- combat ---------- */
function makeEnemy(key, scale=1){
  const d=ENEMIES[key];
  const hp=Math.round(d.hp*scale)+ri(-2,3);
  return { key, name:d.name, kind:d.kind, hp, maxhp:hp, block:0, burn:0, soaked:0, dim:0, might:0, moveIdx:ri(0,d.moves.length-1) };
}
function intentOf(e){
  const m=ENEMIES[e.key].moves[e.moveIdx % ENEMIES[e.key].moves.length];
  if(m[0]==="atk") return { kind:"atk", icon:"⚔", label:`Attack ${m[1]+e.might}`, value:m[1]+e.might };
  if(m[0]==="def") return { kind:"def", icon:"🛡", label:`Defend ${m[1]}`, value:m[1] };
  if(m[0]==="buff") return { kind:"buff", icon:"⬆", label:`${m[2]} +${m[1]}`, value:m[1] };
  return { kind:"debuff", icon:"◐", label:`${m[2]} ${m[1]}`, value:m[1] };
}
function startCombat(kind){
  let keys;
  if(kind==="boss") keys=["boss"];
  else if(kind==="elite") keys=[pick(["warden","keeper"])];
  else { const pool=[["hound","moth"],["leech","hound"],["moth","choir"],["wright"],["hound","leech","moth"],["choir","leech"]];
         keys=pick(pool); if(G.floor>=5 && G.rng()<0.5) keys=[...keys.slice(0,2),pick(["moth","leech"])]; }
  const scale = kind==="boss"?1: 1 + Math.max(0,G.floor-2)*0.06;
  G.combat={ kind, enemies:keys.map(k=>makeEnemy(k,scale)), hand:[], drawPile:shuffle(G.player.deck.map(c=>({...c}))),
    discard:[], exhaust:[], energy:3, maxEnergy:3, turn:1, block:hasRelic("ironbell")?6:0,
    might:0, dim:0, powers:new Set(), selected:-1, busy:false, floats:[], hitWho:null, lungeWho:null,
    banner: kind==="boss"?"The Last Bell tolls":kind==="elite"?"An elite guardian bars the stair":"The flood stirs…" };
  if(hasRelic("oilflask")) G.combat.energy+=1;
  drawCards(5 + (hasRelic("mothcharm")?1:0));
  G.screen="combat"; G.stats.battles++;
  render();
}
function drawCards(n){
  const C=G.combat;
  for(let i=0;i<n;i++){
    if(C.hand.length>=10) break;
    if(!C.drawPile.length){ if(!C.discard.length) break; C.drawPile=shuffle(C.discard); C.discard=[]; }
    C.hand.push(C.drawPile.pop());
  }
}
function addFloat(who,text,cls=""){
  const id=Math.random().toString(36).slice(2);
  G.combat.floats.push({id,who,text,cls});
  setTimeout(()=>{ if(G.combat){ G.combat.floats=G.combat.floats.filter(f=>f.id!==id); if(G.screen==="combat") renderArenaFloats(); } },1050);
}
function damageEnemy(e, raw, ignoreBlock=false){
  const C=G.combat; if(e.hp<=0) return;
  let dmg=raw;
  if(e.soaked>0) dmg=Math.floor(dmg*1.5);
  let blocked=0;
  if(!ignoreBlock && e.block>0){ blocked=Math.min(e.block,dmg); e.block-=blocked; dmg-=blocked; }
  e.hp=Math.max(0,e.hp-dmg); G.stats.damageDealt+=dmg;
  C.hitWho=e; sfx.hit();
  addFloat(e, blocked&&!dmg?`Blocked ${blocked}`:`-${dmg}`, blocked&&!dmg?"blocked":"");
  if(blocked&&dmg) addFloat(e,`🛡${blocked}`,"blocked");
}
function gainBlock(n){
  const C=G.combat; C.block+=n; sfx.block(); addFloat("player",`+${n} Block`,"blocked");
  if(C.powers.has("resonance")){
    const alive=C.enemies.filter(e=>e.hp>0);
    if(alive.length) damageEnemy(pick(alive),3);
  }
}
function healPlayer(n){
  const before=G.player.hp;
  G.player.hp=Math.min(G.player.maxhp,G.player.hp+n);
  if(G.combat) addFloat("player",`+${G.player.hp-before} HP`,"heal");
}
function checkCombatEnd(){
  const C=G.combat; if(!C) return true;
  if(G.player.hp<=0){ G.screen="end"; G.won=false; sfx.lose(); render(); return true; }
  if(C.enemies.every(e=>e.hp<=0)){ victory(); return true; }
  return false;
}
function victory(){
  const C=G.combat;
  if(hasRelic("wick")) healPlayer(2);
  let gold = C.kind==="boss"?0: C.kind==="elite"?ri(55,80):ri(18,34);
  if(hasRelic("mooncoin")) gold=Math.round(gold*1.25);
  G.player.gold+=gold; G.stats.goldEarned+=gold;
  if(C.kind==="boss"){ G.screen="end"; G.won=true; sfx.win(); render(); return; }
  let relic=null;
  if(C.kind==="elite"){
    const pool=Object.keys(RELICS).filter(id=>!hasRelic(id));
    if(pool.length){ relic=pick(pool); grantRelic(relic); }
  }
  const offers=[]; while(offers.length<3){ const id=randomCardId(C.kind==="elite"); if(!offers.includes(id)) offers.push(id); }
  G.reward={ cards:offers.map(id=>({id,up:false})), gold, relic, elite:C.kind==="elite" };
  G.combat=null; G.screen="reward"; sfx.coin(); render();
}
function grantRelic(id){
  if(hasRelic(id)) return;
  G.player.relics.push(id);
  if(id==="tideglass"){ G.player.maxhp+=10; G.player.hp+=10; }
}
async function playCard(index, target=null){
  const C=G.combat; if(!C||C.busy) return;
  const inst=C.hand[index]; if(!inst) return;
  const d=CARDS[inst.id], v=cardVals(inst);
  if(d.cost>C.energy){ toast("Not enough Energy"); return; }
  const alive=C.enemies.filter(e=>e.hp>0);
  const needsTarget = d.type==="Attack" && !v.all && alive.length>1;
  if(needsTarget && !target){
    C.selected = C.selected===index ? -1 : index;
    if(C.selected>=0) toast(`Choose a target for ${d.name}`);
    render(); return;
  }
  C.busy=true; C.selected=-1; C.energy-=d.cost; G.stats.cardsPlayed++;
  C.hand.splice(index,1);
  sfx.card();
  const targets = v.all ? alive : [target||alive[0]].filter(Boolean);
  if(v.dmg){
    const hits=v.hits||1;
    for(let h=0;h<hits;h++){
      for(const e of targets){
        let dmg=v.dmg + C.might;
        if(v.bonusVsAttack && intentOf(e).kind==="atk") dmg+=v.bonusVsAttack;
        if(C.dim>0) dmg=Math.floor(dmg*0.75);
        damageEnemy(e,dmg);
      }
      render(); await sleep(260);
      if(checkCombatEnd()) return;
    }
  }
  for(const e of targets){
    if(v.burn) e.burn+=v.burn;
    if(v.soaked) e.soaked+=v.soaked;
    if(v.dim) e.dim+=v.dim;
  }
  if(v.block) gainBlock(v.block);
  if(v.might){ C.might+=v.might; addFloat("player",`+${v.might} Might`,"heal"); }
  if(v.power) C.powers.add(v.power);
  if(v.energy) C.energy+=v.energy;
  if(v.heal) healPlayer(v.heal);
  if(v.draw) drawCards(v.draw);
  if(d.type==="Power"||v.exhaust) C.exhaust.push(inst); else C.discard.push(inst);
  render(); await sleep(240);
  C.hitWho=null;
  if(checkCombatEnd()) return;
  C.busy=false; render();
}
async function endTurn(){
  const C=G.combat; if(!C||C.busy) return;
  C.busy=true; C.selected=-1;
  C.discard.push(...C.hand); C.hand=[];
  C.banner="The flood answers…"; render(); await sleep(420);
  for(const e of C.enemies){
    if(e.hp<=0) continue;
    if(e.burn>0){ const b=e.burn; e.burn--; e.hp=Math.max(0,e.hp-b); C.hitWho=e; addFloat(e,`🔥-${b}`,"hurt"); render(); await sleep(420);
      if(checkCombatEnd()) return; }
    e.block=0;
    const intent=intentOf(e);
    C.lungeWho=e; render(); await sleep(300);
    if(intent.kind==="atk"){
      let dmg=intent.value; if(e.dim>0) dmg=Math.floor(dmg*0.75);
      const blocked=Math.min(C.block,dmg); C.block-=blocked; dmg-=blocked;
      G.player.hp=Math.max(0,G.player.hp-dmg);
      addFloat("player", dmg?`-${dmg}`:`Blocked ${blocked}`, dmg?"hurt":"blocked");
      if(dmg) sfx.hurt(); else sfx.block();
    } else if(intent.kind==="def"){ e.block+=intent.value; addFloat(e,`+${intent.value} Block`,"blocked"); sfx.block(); }
    else if(intent.kind==="buff"){ e.might+=intent.value; addFloat(e,`+${intent.value} Might`,"heal"); }
    else { C.dim+=intent.value; addFloat("player",`Dim ${intent.value}`,"hurt"); }
    e.moveIdx++;
    if(e.soaked>0)e.soaked--; if(e.dim>0)e.dim--;
    render(); await sleep(480);
    C.lungeWho=null; C.hitWho=null;
    if(checkCombatEnd()) return;
  }
  C.turn++; C.block=0; C.energy=C.maxEnergy + (C.powers.has("reservoir")?1:0);
  if(C.dim>0)C.dim--;
  C.banner=`Turn ${C.turn}`;
  drawCards(5);
  if(C.powers.has("kindled")) gainBlock(3);
  C.busy=false; render();
}

/* ---------- rooms ---------- */
const ROOM_META={
  battle:{icon:"⚔",label:"Battle"}, elite:{icon:"♛",label:"Elite"}, rest:{icon:"🪔",label:"Rest"},
  shop:{icon:"◉",label:"Shop"}, event:{icon:"?",label:"Event"}, boss:{icon:"🔔",label:"The Last Bell"},
};
function enterNode(node){
  if(!availableNodes().some(n=>n.id===node.id)) return;
  G.current=node.id; G.visited.add(node.id); G.floor=node.row+1; G.stats.rooms++;
  sfx.click();
  if(node.type==="battle"||node.type==="elite"||node.type==="boss") startCombat(node.type);
  else if(node.type==="rest"){ G.screen="rest"; render(); }
  else if(node.type==="shop"){ openShop(); }
  else { openEvent(); }
}
function toMap(){ G.screen="map"; G.combat=null; render(); }
function openShop(){
  const cards=[]; while(cards.length<3){ const id=randomCardId(true); if(!cards.some(c=>c.id===id))
    cards.push({id,up:false,price:CARDS[id].rarity==="rare"?165:CARDS[id].rarity==="uncommon"?95:55,sold:false}); }
  const pool=Object.keys(RELICS).filter(id=>!hasRelic(id));
  G.shop={ cards, relic:pool.length?pick(pool):null, relicPrice:150, removed:false };
  G.screen="shop"; render();
}
function openEvent(){
  const events=[
    { title:"The Flooded Shrine", art:"🪔",
      text:"A shrine lamp still burns beneath a foot of black water. Its flame leans toward you, patient as a held breath.",
      choices:[
        {label:"Warm your hands", desc:"Heal 14 HP.", run:()=>{healPlayer(14);return "Warmth returns to your fingers. +14 HP.";}},
        {label:"Take the shrine oil", desc:"Gain a relic, lose 8 HP.", run:()=>{G.player.hp=Math.max(1,G.player.hp-8);
          const pool=Object.keys(RELICS).filter(id=>!hasRelic(id));
          if(pool.length){const r=pick(pool);grantRelic(r);return `You take the ${RELICS[r].name}. The water takes 8 HP in trade.`;}
          G.player.gold+=60;return "The shrine is bare but for 60 gold.";}},
        {label:"Leave it burning", desc:"Gain 35 gold from the offering bowl.", run:()=>{G.player.gold+=35;G.stats.goldEarned+=35;return "+35 gold. The flame does not follow.";}},
      ]},
    { title:"A Parliament of Moths", art:"🦋",
      text:"Bell moths crowd a drowned landing, wings ticking like a hundred small clocks. One carries a card in its feet.",
      choices:[
        {label:"Trade a story", desc:"Add a random card to your deck.", run:()=>{const id=randomCardId(true);G.player.deck.push({id,up:false});return `The moths accept. ${CARDS[id].name} joins your deck.`;}},
        {label:"Follow them down", desc:"Lose 6 HP, gain 70 gold.", run:()=>{G.player.hp=Math.max(1,G.player.hp-6);G.player.gold+=70;G.stats.goldEarned+=70;return "A flooded strongbox, pried open at a cost. +70 gold, -6 HP.";}},
        {label:"Bow and pass", desc:"Upgrade a random card.", run:()=>{const pool=G.player.deck.filter(c=>!c.up);
          if(pool.length){const c=pick(pool);c.up=true;return `${CARDS[c.id].name} is upgraded by moth-light.`;} return "Your deck already shines.";}},
      ]},
  ];
  G.event={ ...pick(events), result:null };
  G.screen="event"; render();
}

/* ---------- rendering ---------- */
function toast(msg){
  const t=$("#toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(toast._h); toast._h=setTimeout(()=>t.classList.remove("show"),2100);
}
function renderTopbar(){
  const p=G.player;
  $("#topbar").innerHTML=`
    <span class="brand">🪔 Lantern of the Flooded Hour</span>
    <span class="pill" title="Health">♥ <span class="hpbar"><i style="width:${100*p.hp/p.maxhp}%"></i></span> <b>${p.hp}/${p.maxhp}</b></span>
    <span class="pill" title="Gold">◉ <b>${p.gold}</b></span>
    <span class="pill" title="Floor">⌂ Floor <b>${Math.max(1,G.floor)}/8</b></span>
    <span class="pill" title="Deck size">🂠 Deck <b>${p.deck.length}</b></span>
    <div class="relics">${p.relics.map(id=>`<span class="relic" title="${RELICS[id].name}: ${RELICS[id].text}">${RELICS[id].icon}</span>`).join("")}</div>
    <button class="iconbtn" id="deck-btn" title="View deck (D)">View Deck</button>
    <button class="iconbtn" id="sound-btn" title="Toggle sound">${G.sound?"🔊":"🔇"}</button>`;
  $("#deck-btn").onclick=()=>{ G.overlay="deck"; G.overlayMode="view"; renderOverlay(); };
  $("#sound-btn").onclick=()=>{ G.sound=!G.sound; renderTopbar(); if(G.sound)sfx.click(); };
}
function render(){
  renderTopbar();
  const s=G.screen;
  if(s==="title") renderTitle();
  else if(s==="map") renderMap();
  else if(s==="combat") renderCombat();
  else if(s==="reward") renderReward();
  else if(s==="rest") renderRest();
  else if(s==="shop") renderShop();
  else if(s==="event") renderEvent();
  else if(s==="end") renderEnd();
  renderOverlay();
}
function renderTitle(){
  $("#screen").innerHTML=`<div class="title-wrap">
    <div>
      <h1 class="game-title">Lantern of<br>the <em>Flooded Hour</em></h1>
      <p class="subtitle">The clocktower drowned at midnight and never struck again. You are Wren, its last
      lantern-keeper. Climb eight flooded floors, build a deck of ember and tide, and ring the Last Bell
      before your light goes out.</p>
      <div class="title-actions">
        <button class="bigbtn" id="start-btn">▶ &nbsp;Begin the Climb</button>
        <span class="keys"><b>Mouse</b> play cards &nbsp; <b>1–9</b> select &nbsp; <b>E</b> end turn &nbsp; <b>D</b> deck</span>
      </div>
      <div class="feature-row"><span>🗺 Branching tower map</span><span>🂠 24 original cards</span>
      <span>♛ Elites, shops &amp; shrines</span><span>🔔 A bell-whale boss</span></div>
    </div>
    <div class="title-art">${towerArt()}</div>
  </div>`;
  $("#start-btn").onclick=()=>{ sfx.win(); G.screen="map"; render(); };
}
function renderMap(){
  const avail=new Set(availableNodes().map(n=>n.id));
  const lines=G.map.nodes.flatMap(n=>n.edges.map(id=>{
    const m=nodeById(id), hot=G.current===n.id&&avail.has(id), done=G.visited.has(n.id)&&G.visited.has(id);
    return `<line x1="${n.x}" y1="${n.y}" x2="${m.x}" y2="${m.y}" stroke="${hot?"#39d0c4":done?"#f2c14e":"#7fa8b8"}"
      stroke-width="${hot?0.85:0.45}" stroke-dasharray="${hot?"0":"1.6 1.2"}" opacity="${hot?0.95:0.55}"/>`;
  })).join("");
  const nodes=G.map.nodes.map(n=>{
    const cls=["node",n.type,G.visited.has(n.id)?"visited":"",G.current===n.id?"current":"",avail.has(n.id)?"available":"locked"].join(" ");
    return `<button class="${cls}" data-node="${n.id}" style="left:${n.x}%;top:${n.y}%"
      ${avail.has(n.id)?"":"disabled"} title="${ROOM_META[n.type].label}">
      ${ROOM_META[n.type].icon}<small>${ROOM_META[n.type].label}</small></button>`;
  }).join("");
  $("#screen").innerHTML=`<div class="map-wrap">
    <div class="map-board"><h2>The Drowned Clocktower</h2>
      <svg class="map-svg" viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>${nodes}
    </div>
    <aside class="map-side panel">
      <h3>Choose your stair</h3>
      <p>${G.current===null?"The flood has taken the ground floor. Pick a glowing room to begin the climb."
        :"Glowing rooms are within reach. Every path ends at the Last Bell — choose what your deck needs on the way."}</p>
      <div class="legend">
        <span><i>⚔</i> Battle — win a card</span>
        <span><i>♛</i> Elite — win a relic</span>
        <span><i>🪔</i> Rest — heal or upgrade</span>
        <span><i>◉</i> Shop — cards &amp; relics</span>
        <span><i>?</i> Event — a flooded surprise</span>
        <span><i>🔔</i> The Last Bell — end of the run</span>
      </div>
      <p>♥ ${G.player.hp}/${G.player.maxhp} &nbsp;·&nbsp; ◉ ${G.player.gold} gold &nbsp;·&nbsp; 🂠 ${G.player.deck.length} cards</p>
    </aside>
  </div>`;
  document.querySelectorAll("[data-node]").forEach(b=>b.onclick=()=>enterNode(nodeById(+b.dataset.node)));
}
function chipsHTML(e){
  const c=[];
  if(e.block>0)c.push(`<span class="chip block">🛡 ${e.block} Block</span>`);
  if(e.burn>0)c.push(`<span class="chip burn">🔥 ${e.burn} Burn</span>`);
  if(e.soaked>0)c.push(`<span class="chip soaked">💧 ${e.soaked} Soaked</span>`);
  if(e.dim>0)c.push(`<span class="chip dim">◐ ${e.dim} Dim</span>`);
  if(e.might>0)c.push(`<span class="chip might">⬆ ${e.might} Might</span>`);
  return `<div class="chips">${c.join("")}</div>`;
}
function playerChips(){
  const C=G.combat,c=[];
  if(C.block>0)c.push(`<span class="chip block">🛡 ${C.block} Block</span>`);
  if(C.might>0)c.push(`<span class="chip might">⬆ ${C.might} Might</span>`);
  if(C.dim>0)c.push(`<span class="chip dim">◐ ${C.dim} Dim</span>`);
  for(const p of C.powers)c.push(`<span class="chip power">✦ ${p==="kindled"?"Kindled Heart":p==="reservoir"?"Oil Reservoir":"Bell Resonance"}</span>`);
  return `<div class="chips">${c.join("")}</div>`;
}
function fighterHTML(){
  const C=G.combat, p=G.player;
  const pos = C.enemies.length===1 ? [56] : C.enemies.length===2 ? [40,66] : [34,55,76];
  const floatsFor=who=>C.floats.filter(f=>f.who===who)
    .map((f,i)=>`<div class="floatnum ${f.cls}" style="left:${50+(i%3-1)*16}%;top:${6+i*9}%">${f.text}</div>`).join("");
  const player=`<div class="fighter player ${C.hitWho==="player"?"hit":""}" id="fighter-player">
      ${floatsFor("player")}
      <div class="art" style="width:74%;margin:0 auto">${playerArt()}</div>
      <div class="name">Wren, Lantern-Keeper</div>
      <div class="hpwrap"><span class="hpbar"><i style="width:${100*p.hp/p.maxhp}%"></i></span>
      <div class="hptext">♥ ${p.hp}/${p.maxhp}</div></div>${playerChips()}
    </div>`;
  const enemies=C.enemies.map((e,i)=>{
    if(e.hp<=0) return "";
    const intent=intentOf(e);
    const targetable=C.selected>=0;
    return `<div class="fighter enemy ${targetable?"targetable":""} ${C.hitWho===e?"hit":""} ${C.lungeWho===e?"lunge":""}"
        data-enemy="${i}" style="left:${pos[i]}%;width:${e.key==="boss"?25:19}%">
      <div class="intent ${intent.kind}">${intent.icon} ${intent.label}</div>
      ${floatsFor(e)}
      <div class="art" style="width:${e.key==="boss"?82:78}%;margin:0 auto">${enemyArt(e.kind)}</div>
      <div class="name">${e.name}</div>
      <div class="hpwrap"><span class="hpbar"><i style="width:${100*e.hp/e.maxhp}%"></i></span>
      <div class="hptext">♥ ${e.hp}/${e.maxhp}</div></div>${chipsHTML(e)}
    </div>`;
  }).join("");
  return player+enemies;
}
function renderArenaFloats(){ /* floats are re-rendered with the arena; this keeps timers harmless */ }
function renderCombat(){
  const C=G.combat; if(!C){ toMap(); return; }
  const n=C.hand.length;
  const hand=C.hand.map((inst,i)=>{
    const rot=n>1?(i-(n-1)/2)*4.5:0, lift=n>1?Math.abs(i-(n-1)/2)*7:0;
    const unplayable=CARDS[inst.id].cost>C.energy||C.busy;
    return `<div style="transform:rotate(${rot}deg) translateY(${lift}px);z-index:${i+1}">
      ${cardHTML(inst,{key:i+1,cls:`${unplayable?"unplayable":""} ${C.selected===i?"selected":""}`,
        attrs:`data-hand="${i}"`})}</div>`;
  }).join("");
  $("#screen").innerHTML=`<div class="combat">
    <div class="arena">
      <div class="turnbanner"><div class="t">${C.banner}</div>
        <div class="s">Turn ${C.turn} · ${C.kind==="boss"?"Boss":C.kind==="elite"?"Elite":"Battle"} · Floor ${G.floor}</div></div>
      <div class="floorline"></div>
      ${fighterHTML()}
    </div>
    <div class="handbar">
      <div class="energy"><div><b>${C.energy}/${C.maxEnergy}</b><span>ENERGY</span></div></div>
      <div class="pile draw"><div>🂠<b>${C.drawPile.length}</b><span>DRAW PILE</span></div></div>
      <div class="hand">${hand||'<p style="color:#9fc6c0;padding-bottom:8%">Your hand is empty — end the turn.</p>'}</div>
      <div class="pile discard"><div>♻<b>${C.discard.length}</b><span>DISCARD</span></div></div>
      <div class="endturn"><button id="end-btn" ${C.busy?"disabled":""}>End Turn ⏭</button><small>press E</small></div>
    </div>
  </div>`;
  document.querySelectorAll("[data-hand]").forEach(el=>{
    el.onclick=()=>playCard(+el.dataset.hand);
    el.onkeydown=ev=>{ if(ev.key==="Enter"||ev.key===" "){ ev.preventDefault(); playCard(+el.dataset.hand); } };
  });
  document.querySelectorAll("[data-enemy]").forEach(el=>{
    el.onclick=()=>{ if(C.selected>=0) playCard(C.selected, C.enemies[+el.dataset.enemy]); };
  });
  const end=$("#end-btn"); if(end) end.onclick=endTurn;
}
function renderReward(){
  const r=G.reward;
  $("#screen").innerHTML=`<div class="center-wrap">
    <h2>${r.elite?"Elite Felled!":"Victory!"}</h2>
    <p class="lede">◉ +${r.gold} gold${r.relic?` &nbsp;·&nbsp; ${RELICS[r.relic].icon} Relic gained: <b>${RELICS[r.relic].name}</b> — ${RELICS[r.relic].text}`:""}
      <br>Choose a card for your deck (${G.player.deck.length} cards):</p>
    <div class="card-row">${r.cards.map((c,i)=>cardHTML(c,{attrs:`data-reward="${i}"`})).join("")}</div>
    <button class="ghostbtn" id="skip-btn">Skip — keep the deck lean</button>
  </div>`;
  document.querySelectorAll("[data-reward]").forEach(el=>el.onclick=()=>{
    const c=r.cards[+el.dataset.reward]; G.player.deck.push({...c}); sfx.card();
    toast(`${CARDS[c.id].name} added to your deck`); toMap();
  });
  $("#skip-btn").onclick=()=>{ sfx.click(); toMap(); };
}
function renderRest(){
  const heal=Math.round(G.player.maxhp*0.3);
  $("#screen").innerHTML=`<div class="center-wrap">
    <h2>🪔 A Dry Landing</h2>
    <p class="lede">For once, the stair is dry and the lamp burns steady. Rest a while, keeper — the tower can wait one hour.</p>
    <div class="choice-row">
      <button class="choice panel" id="rest-heal"><h3>♥ Rest</h3><p>Heal ${heal} HP (30% of max).<br>Currently ${G.player.hp}/${G.player.maxhp} HP.</p></button>
      <button class="choice panel" id="rest-upgrade"><h3>✦ Tend the Flame</h3><p>Upgrade a random card in your deck (+3 damage / Block / healing, forever).</p></button>
    </div>
  </div>`;
  $("#rest-heal").onclick=()=>{ healPlayer(heal); sfx.coin(); toast(`Rested. +${heal} HP`); toMap(); };
  $("#rest-upgrade").onclick=()=>{
    const pool=G.player.deck.filter(c=>!c.up);
    if(pool.length){ const c=pick(pool); c.up=true; toast(`${CARDS[c.id].name} upgraded!`); }
    else toast("Every card already shines");
    sfx.card(); toMap();
  };
}
function renderShop(){
  const s=G.shop;
  $("#screen").innerHTML=`<div class="center-wrap">
    <h2>◉ The Ferryman's Stall</h2>
    <p class="lede">“Cards for the climb, keeper. Gold spends the same drowned or dry.” &nbsp; You carry ◉ ${G.player.gold}.</p>
    <div class="card-row">${s.cards.map((c,i)=>s.sold
      ? `<div class="card" style="display:grid;place-items:center;opacity:.45"><b>SOLD</b></div>`
      : cardHTML(c,{price:c.price,attrs:`data-shop="${i}"`})).join("")}</div>
    <div class="choice-row">
      ${s.relic?`<button class="ghostbtn" id="shop-relic" ${G.player.gold<s.relicPrice?"disabled":""}>
        ${RELICS[s.relic].icon} ${RELICS[s.relic].name} — ${RELICS[s.relic].text} (◉ ${s.relicPrice})</button>`:""}
      <button class="ghostbtn" id="shop-remove" ${s.removed||G.player.gold<75?"disabled":""}>
        ✂ Remove a card from your deck (◉ 75)</button>
      <button class="bigbtn" id="shop-leave">Leave the Stall →</button>
    </div>
  </div>`;
  document.querySelectorAll("[data-shop]").forEach(el=>el.onclick=()=>{
    const c=s.cards[+el.dataset.shop];
    if(G.player.gold<c.price){ toast("Not enough gold"); return; }
    G.player.gold-=c.price; c.sold=true; G.player.deck.push({id:c.id,up:false});
    sfx.coin(); toast(`${CARDS[c.id].name} bought`); render();
  });
  const rb=$("#shop-relic"); if(rb) rb.onclick=()=>{
    if(G.player.gold<s.relicPrice) return;
    G.player.gold-=s.relicPrice; grantRelic(s.relic); toast(`${RELICS[s.relic].name} gained`); s.relic=null; sfx.coin(); render();
  };
  const rm=$("#shop-remove"); if(rm) rm.onclick=()=>{ G.overlay="deck"; G.overlayMode="remove"; renderOverlay(); };
  $("#shop-leave").onclick=()=>{ sfx.click(); toMap(); };
}
function renderEvent(){
  const e=G.event;
  $("#screen").innerHTML=`<div class="center-wrap">
    <h2>${e.art} ${e.title}</h2>
    <p class="lede">${e.result||e.text}</p>
    ${e.result
      ? `<button class="bigbtn" id="event-go">Climb On →</button>`
      : `<div class="choice-row">${e.choices.map((c,i)=>
          `<button class="choice panel" data-event="${i}"><h3>${c.label}</h3><p>${c.desc}</p></button>`).join("")}</div>`}
  </div>`;
  document.querySelectorAll("[data-event]").forEach(el=>el.onclick=()=>{
    e.result=e.choices[+el.dataset.event].run(); sfx.card(); render();
  });
  const go=$("#event-go"); if(go) go.onclick=()=>{ sfx.click(); toMap(); };
}
function renderEnd(){
  const won=G.won, s=G.stats;
  $("#screen").innerHTML=`<div class="center-wrap">
    <h2>${won?"🔔 The Bell Rings Again":"🪔 The Light Goes Out"}</h2>
    <p class="lede">${won
      ? "Chronowhale sinks beneath the flood, and for the first time in a hundred years the tower strikes the hour. Dawn finds Wren on the roof, lantern high, the waters already receding."
      : `The flood closes over the stair on floor ${G.floor}. Somewhere above, a bell waits for the next keeper — and the next deck.`}</p>
    <div class="stats">
      <div><b>${G.floor}/8</b><span>FLOORS CLIMBED</span></div>
      <div><b>${s.battles}</b><span>BATTLES FOUGHT</span></div>
      <div><b>${s.cardsPlayed}</b><span>CARDS PLAYED</span></div>
      <div><b>${s.damageDealt}</b><span>DAMAGE DEALT</span></div>
      <div><b>${G.player.deck.length}</b><span>DECK SIZE</span></div>
      <div><b>◉ ${G.player.gold}</b><span>GOLD LEFT</span></div>
    </div>
    <button class="bigbtn" id="again-btn">↻ &nbsp;New Run</button>
  </div>`;
  $("#again-btn").onclick=()=>{ newRun((Math.random()*1e9)|0); G.screen="map"; sfx.win(); render(); };
}
function renderOverlay(){
  const ov=$("#overlay");
  if(G.overlay!=="deck"){ ov.className=""; ov.innerHTML=""; return; }
  const remove=G.overlayMode==="remove";
  ov.className="open";
  ov.innerHTML=`<div class="deckbox panel">
    <header><h2>🂠 Your Deck — ${G.player.deck.length} cards${remove?" · click a card to remove it (◉ 75)":""}</h2>
    <button class="ghostbtn" id="deck-close">Close ✕</button></header>
    <div class="deckgrid">${G.player.deck.map((c,i)=>cardHTML(c,{attrs:`data-deck="${i}"`})).join("")}</div>
  </div>`;
  $("#deck-close").onclick=()=>{ G.overlay=null; renderOverlay(); };
  if(remove) document.querySelectorAll("[data-deck]").forEach(el=>el.onclick=()=>{
    if(G.player.gold<75){ toast("Not enough gold"); return; }
    const [gone]=G.player.deck.splice(+el.dataset.deck,1);
    G.player.gold-=75; if(G.shop) G.shop.removed=true;
    G.overlay=null; sfx.coin(); toast(`${CARDS[gone.id].name} removed from your deck`); render();
  });
}

/* ---------- deterministic screenshot states ---------- */
function midRunSetup(){
  G.player.hp=58; G.player.maxhp=72; G.player.gold=143;
  G.player.relics=["wick","ironbell","mothcharm"];
  G.player.deck=["jab","jab","jab","brace","brace","ember","tidestep","bellstrike","prism","chain",
    "secondwind","mothwing","kindle","geargrind","lowtide","oilskin"].map((id,i)=>({id,up:i===8}));
  G.floor=5; G.stats={battles:6,cardsPlayed:31,damageDealt:212,goldEarned:164,rooms:5};
}
function shotCombat(boss=false){
  midRunSetup();
  if(boss){ G.player.hp=41; G.floor=8; }
  G.combat={ kind:boss?"boss":"elite", enemies:[], hand:[], drawPile:[], discard:[], exhaust:[],
    energy:3, maxEnergy:3, turn:boss?4:3, block:8, might:1, dim:0,
    powers:new Set(["kindled"]), selected:-1, busy:false, floats:[], hitWho:null, lungeWho:null,
    banner:boss?"The Last Bell tolls":"An elite guardian bars the stair" };
  const C=G.combat;
  if(boss){
    const b=makeEnemy("boss"); b.hp=96; b.maxhp=150; b.block=12; b.might=3; b.burn=2; b.moveIdx=0;
    const m=makeEnemy("moth"); m.hp=19; m.maxhp=28; m.soaked=1; m.moveIdx=2;
    C.enemies=[m,b];
    C.hand=["floodgate","brace","ember","stormlantern","secondwind"].map(id=>({id,up:id==="stormlantern"}));
  } else {
    const h=makeEnemy("hound"); h.hp=21; h.maxhp=34; h.burn=2; h.moveIdx=0;
    const m=makeEnemy("moth"); m.hp=24; m.maxhp=28; m.soaked=1; m.moveIdx=1;
    const w=makeEnemy("wright"); w.hp=38; w.maxhp=46; w.block=10; w.might=2; w.moveIdx=1;
    C.enemies=[h,m,w];
    C.hand=["prism","brace","ember","hourhand","mothwing"].map(id=>({id,up:id==="prism"}));
  }
  C.drawPile=Array.from({length:8},(_,i)=>({id:["jab","brace","chain","tidestep","oilskin","bellstrike","silt","lowtide"][i],up:false}));
  C.discard=Array.from({length:4},(_,i)=>({id:["jab","brace","ember","tidestep"][i],up:false}));
  G.screen="combat";
}
function shotMap(){
  midRunSetup();
  // walk a plausible path up the first four rows
  let node=G.map.rows[0][1]||G.map.rows[0][0];
  for(let r=0;r<4;r++){
    G.visited.add(node.id); G.current=node.id;
    const next=node.edges.map(nodeById);
    node=next[Math.min(1,next.length-1)];
  }
  G.floor=4; G.screen="map";
}
function shotReward(){
  midRunSetup(); G.player.gold=211;
  G.reward={ cards:[{id:"lighthouse",up:false},{id:"reservoir",up:false},{id:"stormlantern",up:false}],
    gold:68, relic:"ironbell", elite:true };
  G.screen="reward";
}

/* ---------- input & boot ---------- */
document.addEventListener("keydown",ev=>{
  if(!G) return;
  if(ev.key==="Escape"){ if(G.overlay){G.overlay=null;renderOverlay();}
    else if(G.combat&&G.combat.selected>=0){G.combat.selected=-1;render();} return; }
  if(ev.key.toLowerCase()==="d"){ G.overlay=G.overlay==="deck"?null:"deck"; G.overlayMode="view"; renderOverlay(); return; }
  if(G.screen==="title"&&(ev.key==="Enter"||ev.key===" ")){ G.screen="map"; render(); return; }
  if(G.screen==="combat"&&G.combat&&!G.combat.busy){
    if(ev.key.toLowerCase()==="e"||ev.key==="Enter"){ endTurn(); return; }
    const n=parseInt(ev.key,10);
    if(n>=1&&n<=G.combat.hand.length) playCard(n-1);
  }
});
(function boot(){
  // decorative arches behind everything
  const arches=document.createElement("div"); arches.className="arches";
  arches.innerHTML=`<svg width="100%" height="100%" viewBox="0 0 1280 720" preserveAspectRatio="none">
    ${[90,330,570,810,1050].map(x=>`<path d="M${x} 720V300a95 150 0 0 1 190 0v420" fill="none" stroke="#7dd3fc" stroke-width="3" opacity=".16"/>`).join("")}
    <circle cx="1080" cy="120" r="74" fill="none" stroke="#f2c14e" stroke-width="3" opacity=".22"/>
    <circle cx="1080" cy="120" r="52" fill="none" stroke="#f2c14e" stroke-width="2" opacity=".16"/>
    <path d="M1080 120V78M1080 120l34 20" stroke="#f2c14e" stroke-width="4" opacity=".3" stroke-linecap="round"/>
  </svg>`;
  $("#bg").appendChild(arches);
  const seed=parseInt(params.get("seed")||"1",10)||1;
  newRun(seed);
  const shot=params.get("shot");
  if(shot==="map") shotMap();
  else if(shot==="combat") shotCombat(false);
  else if(shot==="boss") shotCombat(true);
  else if(shot==="reward") shotReward();
  else if(shot==="start"||shot==="title") G.screen="title";
  render();
  window.__game=()=>G; // handy for automated playtests
})();
