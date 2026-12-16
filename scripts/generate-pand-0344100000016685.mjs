// Parkeergarage in Utrecht. Alle maten in m, tijdens de bouw Z in m NAP.
// node scripts/generate-pand-0344100000016685.mjs [--out reproduce]
import {
  Manifold, box, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0344100000016685";
const id = "NL.IMBAG.Pand.0344100000016685";
const baseNap = 4.08; // laagste straatpeil 4,30 minus 22 cm plaatsingsmarge

// BAG WFS, EPSG:28992. Ook de tussenpunten langs de inritten behouden.
const bag = [
  [136648.992,455622.642], [136649.407,455621.418], [136648.861,455621.223],
  [136649.869,455618.369], [136655.130,455620.002], [136655.535,455618.760],
  [136698.617,455633.456], [136697.692,455636.138], [136697.177,455637.632],
  [136701.442,455639.106], [136693.299,455662.853], [136693.864,455663.035],
  [136692.251,455667.592], [136688.330,455666.285], [136688.456,455665.906],
  [136670.359,455659.711], [136644.212,455650.761], [136645.692,455646.368],
  [136641.436,455644.916], [136646.047,455631.322], [136646.838,455628.990],
  [136647.162,455628.036], [136647.946,455625.726], [136648.251,455624.825],
];
const dx = bag[6][0] - bag[5][0], dy = bag[6][1] - bag[5][1];
const c = dx / Math.hypot(dx, dy), s = dy / Math.hypot(dx, dy);
const origin = [bag[5][0] + 20*c - 17*s, bag[5][1] + 20*s + 17*c];
const footprint = bag.map(([x,y]) => [
  (x-origin[0])*c + (y-origin[1])*s, (y-origin[1])*c - (x-origin[0])*s,
]);
const boundary = prism(footprint, baseNap, 22);
const additions = [], cuts = [];

// AHN DSM en 3D BAG LoD2.2. Twee tegengestelde hellingbanen tussen
// de vlakke keerplaatsen. De noordbaan komt een etage hoger terug.
const west = -12.18, east = 17.10, split = 6.40;
const low = 15.58, high = 16.99, storey = 2.82;
const slope = (high-low)/(east-west);
const rising = x => low + slope*(x-west);
const falling = x => low - slope*(x-west);
const deck = (y0, y1, profile) =>
  prism([[-32,baseNap-1], [34,baseNap-1], ...profile.slice().reverse()], -y1, -y0)
    .rotate([90,0,0]);
const south = deck(-19,0, [[-32,low],[west,low],[east,high],[34,high]]);
const north = deck(0,19, [
  [-32,low],[west,low],[split,falling(split)],[split,falling(split)+storey],
  [east,high],[34,high],
]);
const decks = south.add(north);
additions.push(boundary.intersect(decks));

// Opstanden uit één stuk met het dek. Het bovenvlak volgt telkens de baan.
function kerb(x0,y0,x1,y1,h) {
  const mask = box(x0,y0,13,x1,y1,19);
  additions.push(mask.intersect(boundary).intersect(decks.translate([0,0,h])));
}
kerb(-27,-18,31,-15.86,.68);
kerb(-26,-13,-23.86,13,.44);
kerb(-26,11.24,-20.3,13,.44);
kerb(-21,11.24,-19.28,18,.48);
kerb(-20.4,15.87,26.6,18,.48);
kerb(28.91,-13,31,13,.54);
kerb(25.4,-13,31,-11.48,.54);
kerb(24.43,-18,26,-11.48,.68);
// Vlakke deksteen over de volle breedte van de kopse wand. Een
// doorlopende helling zou hier op de laatste printlaag een punt vormen.
additions.push(box(split,-.56,14,split+1.04,17.1,falling(split)+storey+.54)
  .intersect(boundary));

// Scheidingsrand tussen de banen, met de drie lichtpunten uit de luchtfoto.
// De twee helften komen bij de sprong samen op de hoogste van beide dekken.
function ridge(x0,x1,level) {
  additions.push(hull([x0,x1].flatMap(x => [-.56,.56].flatMap(y =>
    [[x,y,13.8],[x,y,level(x)+.54]]))));
}
ridge(west,split,rising);
ridge(split+.75,east,x => falling(x)+storey);
for (const [x,top] of [[west,18.48],[2.30,19.24],[east,19.13]]) {
  const section = (w,z) => ring3(rect(x-w/2,-w/2,x+w/2,w/2),z);
  additions.push(box(x-.49,-.49,14,x+.49,.49,top-.93),
    hull([...section(.98,top-1.23),...section(1.34,top-.91),...section(1.34,top)]));
}

// De lage opbouw is op de orthofoto en in het DSM afleesbaar, maar
// ontbreekt in het LoD2.2-dak. De hoge kern heeft een lager voorportaal.
const sw = [footprint[1],footprint[2],footprint[3],footprint[4],[-19.98,-12.48]];
const ne = [footprint[10],footprint[11],footprint[12],footprint[13],footprint[14],[26.37,12.55]];
additions.push(prism(sw,14,17.94), prism(ne,15,21.01),
  box(24.77,12.63,16.4,26.69,16.92,19.41));

// Lokale s-as langs de gevel, d positief naar binnen. Alle sluitvlakken
// krijgen een schuine onderkant, ook achter de buitenkant van een kader.
function facade([x,y],[u,v]) {
  const length = Math.hypot(u-x,v-y);
  const a = (u-x)/length, b = (v-y)/length;
  const point = (t,d,z) => [x+a*t-b*d, y+b*t+a*d, z];
  function band(l,r,z0,z1,lip=.25,grade=0) {
    additions.push(hull([l,r].flatMap(t => {
      const dz = (t-l)*grade;
      return [[.24,z0-.33],[.24,z1],[-lip,z1],[-lip,z0+1.32*lip]]
        .map(([d,z]) => point(t,d,z+dz));
    })));
  }
  function opening(t,width,sill,head,depth=.38,grade=0,bevel=0) {
    const w = width/2;
    const profile = [[-w,sill],[w,sill],[w,head-bevel],[-w,head-bevel]];
    if (bevel) profile.push([w-bevel,head],[-w+bevel,head]);
    cuts.push(hull([-.8,depth].flatMap(d => profile.map(([i,h]) =>
      point(t+i,d,h+i*grade-(h===sill ? 0 : d*1.35))))));
  }
  // Gestileerde, afgeschuinde gaten van het doorlopende betonscherm.
  function screen(l,r,count,z,grade) {
    const pitch = (r-l)/count;
    for (let k=0; k<4; k++) {
      const h = z-storey*k;
      band(l,r,h-.65,h+.27,.22,grade);
      for (let i=0; i<count; i++) {
        const t = l+pitch*(i+.5)+(k%2 ? -.15 : .15);
        const mid = Math.max(5.89,h+(t-l)*grade-1.49);
        const w = (pitch-1.02)/2;
        cuts.push(hull([-.65,.36].flatMap(d => [-1,1].flatMap(sign =>
          [[w,0],[.46,-.82],[.46,.82]].map(([i,q]) =>
            point(t+sign*i,d,mid+q+sign*i*grade-(q>0 ? 1.36*d : 0)))))));
      }
    }
  }
  // Langgerekte ventilatiekozijnen met een brede middenstijl.
  function bays(l,r,count,z,grade=0,rows=4,plinth=5.08) {
    const pitch = (r-l)/count;
    for (let k=0; k<rows; k++) {
      const h = z-storey*k;
      band(l,r,h-.64,h+.30,.27,grade);
      for (let i=0; i<count; i++) {
        const t = l+(i+.5)*pitch;
        const group = pitch-1.05;
        const panes = group>4.1 ? 2 : 1;
        const width = (group-.94*(panes-1))/panes;
        for (let j=0; j<panes; j++) {
          const m = t+(j-(panes-1)/2)*(width+.94);
          const head = h+(m-l)*grade-.58;
          // Lagere ventilatiestrook boven de plint waar de baan afdaalt.
          const sill = Math.max(head-1.48, plinth + Math.abs(grade)*width/2);
          opening(m,width,sill,Math.max(head,sill+1.14),.38,grade,.23);
        }
      }
    }
  }
  return {length,band,opening,screen,bays};
}

const wall = (i,j) => facade(footprint[i],footprint[j]);
const front = wall(5,6);
front.screen(.12,west+20,3,low,0);
front.screen(west+20,east+20,11,low,slope);
front.screen(east+20,front.length-.14,3,high,0);
wall(6,8).screen(.24,4.50,1,high,0);
wall(8,9).screen(-.08,4.33,1,high,0);
const right = wall(9,10);
right.bays(.20,right.length-.21,4,high);

// Achtergevel in omgekeerde richting. De twee reeksen kozijnen volgen
// de aparte vloerlijnen, met een blinde penant bij de deksprong.
const rear = wall(14,16);
const backSplit = footprint[14][0]-split;
const backWest = footprint[14][0]-west;
const backEast = footprint[14][0]-east;
rear.bays(.22,backEast,2,high);
rear.bays(backEast,backSplit-.49,2,high,slope);
rear.bays(backSplit+.49,backWest,3,falling(split-.49),slope);
rear.bays(backWest,rear.length-.20,2,low);
wall(16,17).bays(.22,4.72,1,low);
wall(17,18).bays(-.08,4.29,1,low);

// Westkant. De drie korte BAG-segmenten aan de straat hebben nagenoeg
// dezelfde breedte. Maak er drie diepe poortnissen met gedeelde stijlen van.
const left = wall(18,1);
left.bays(.20,13.30,2,low);
left.bays(13.30,left.length-.19,2,low,0,3,8.26);
left.band(13.36,24.51,7.24,8.23,.42);
for (const start of [13.39,16.84,20.27,23.54]) {
  left.band(start,start+.94,5.04,8.06,.24);
}
for (const [i,j] of [[19,20],[21,22],[23,0]]) {
  const gate = wall(i,j);
  gate.opening(gate.length/2,gate.length,5.02,7.18,.58,0,.38);
}

// Smalle vensters en deuren van de beide trappenhuizen.
function stair(wall,levels,door,paired) {
  const m = wall.length/2;
  for (let k=0; k<levels; k++) {
    const sill = 5.34 + k*storey;
    if (door && k===0) wall.opening(m,wall.length-1.94,5.02,7.92,.48,0,.28);
    else if (paired) {
      for (const dir of [-1,1]) wall.opening(m+dir*1.04,1.12,sill,sill+1.84,.36);
    } else wall.opening(m,1.08,sill,sill+1.84,.36);
  }
  const cap = levels===5 ? 21.01 : 17.94;
  wall.band(.05,wall.length-.05,cap-1.01,cap,.24);
}
stair(wall(2,3),4,false,false);
stair(wall(3,4),4,true,true);
stair(wall(11,12),5,true,true);
stair(wall(12,13),5,false,true);
facade(sw[4],sw[0]).opening(2.71,1.75,15.72,17.68,.37);
facade(ne[5],ne[0]).opening(1.82,1.54,17.31,19.95,.36);
facade([24.77,16.92],[24.77,12.63]).opening(2.15,1.72,17.12,19.22,.37);

// Daar waar de afrit onder het hoogste dek verdwijnt, wordt alleen
// de aanzet gemodelleerd. Houd een massieve latei boven de rijbaan.
const passage = facade([split,16],[split,0]);
passage.opening(7.5,5.51,falling(split)-.12,17.05,.60,0,.37);
for (const t of [2.28,12.76]) passage.opening(t,2.88,15.48,17.04,.36,0,.18);

// De dubbele witte strepen op het dek worden korte, ondiepe sleuven.
// De arceringen van de verdrijvingsvlakken zijn afzonderlijk uitgesneden.
function engraving(poly,level) {
  cuts.push(hull(poly.flatMap(([x,y]) => [[x,y,level(x)-.19],[x,y,level(x)+.08]])));
}
function stalls(start,count,y,level) {
  for (let i=0; i<count; i++) {
    const x = start+2.42*i;
    engraving(rect(x-.47,y-.81,x+.47,y+.81),level);
  }
}
stalls(-16.91,2,-12.95,()=>low);
stalls(-10.59,12,-12.95,rising);
stalls(19.05,3,-12.95,()=>high);
stalls(-9.85,11,-4.05,rising);
stalls(-9.53,6,3.98,falling);
stalls(-9.53,6,12.71,falling);
stalls(9.32,3,13.90,x=>falling(x)+storey);
stalls(17.91,3,13.90,()=>high);
for (let i=0; i<8; i++) {
  const y = -10.1+i*2.42;
  engraving(rect(-21.09,y-.47,-19.47,y+.47),()=>low);
}
function hatch(x,y,w,h,level) {
  const limits = prism(rect(x,y,x+w,y+h),13,18);
  for (let start=2.2; start<w+h-1.9; start+=2.95) {
    const stripe = [start-.68,start+.68].flatMap(d =>
      [[x+d-h-1,y-1],[x+d+1,y+h+1]]);
    cuts.push(hull(stripe.flatMap(([a,b]) =>
      [[a,b,level(a)-.19],[a,b,level(a)+.08]])).intersect(limits));
  }
}
hatch(-12.15,-11.14,7.61,5.25,rising);
hatch(8.37,5.75,4.79,6.34,x=>falling(x)+storey);
hatch(18.47,-5.27,5.91,12.30,()=>high);

// Richtingspijl op de zuidelijke baan, met verbrede schacht en stompe punt.
engraving([[1.27,-7.72],[1.27,-6.76],[2.98,-5.84],[2.98,-8.64]],rising);
engraving(rect(2.83,-7.72,4.76,-6.76),rising);

const model = union(additions).subtract(union(cuts)).translate([0,0,-baseNap]);
// Bouw de manifold opnieuw op met de float32-coördinaten van de export.
// Zo vallen samenvallende punten op de naden ook in de STL samen.
const garage = new Manifold(model.asOriginal().simplify(.002).getMesh());
if (garage.status()!=="NoError" || garage.genus()!==0 || garage.decompose().length!==1)
  throw new Error("De garage moet één gesloten volume vormen.");
const overhang = downFaces(garage,0);
if (overhang.length) throw new Error(JSON.stringify(overhang));

const catalog = {
  name: "Parkeergarage met hellingbanen (Utrecht)",
  origin, xAxis: [c,s], groundOffsetMetres: -.22,
  groundSamplePoints: [[-27,-9],[-27,4],[-19,-18],[0,-18],[24,-18],[32,10],[24,19],[0,19],[-14,19]],
  replacesBuildings: [id],
  showcase: {place:"Utrecht",category:"architectuur",added:"2026-12-14"},
  description: "Utrechtse parkeergarage met de oorsprong op de middenlijn, 20 m langs de zuidgevel en 17 m naar binnen vanaf de westelijke hoek van die gevel. +X volgt de lange gevel naar het oostnoordoosten. Twee tegengesteld hellende parkeerdekken met een niveausprong, keerplaatsen, hoekopbouwen en verzonken belijning. De schermgevel, kozijnen en drie poorten zijn benaderd in reliëf. Interieur en dun hekwerk zijn weggelaten.",
  realWorld: {
    bagAreaM2: 1823.61, southFacadeM: Math.hypot(dx,dy), streetNapM: [4.30,4.99],
    landingNapM: [low,high], rampSlopePercent: +(100*slope).toFixed(2),
    splitLocalXM: split, deckStepM: storey, stairRoofsNapM: [17.94,19.41,21.01],
  },
  sources: [
    "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136573.4,455532.85,136773.4,455732.85,EPSG:28992",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136573.4,455532.85,136773.4,455732.85&WIDTH=400&HEIGHT=400",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136573.4,455532.85,136773.4,455732.85&WIDTH=400&HEIGHT=400",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136573.4,455532.85,136773.4,455732.85&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000016685",
  ],
};
await writeLandmark({slug, nodes:[["building:parkeergarage",garage]], base:0, catalog});
