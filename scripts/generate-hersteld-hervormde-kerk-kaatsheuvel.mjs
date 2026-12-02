import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "hersteld-hervormde-kerk-kaatsheuvel";
const origin = [129134,409163];
const angle = -4.64 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.62;
const base = -.35;
const z = (nap) => nap-groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,bottom,z(26)));
}
function loft(sections) {
  return hull(sections.flatMap(([ring,height]) => ring3(ring,z(height))));
}

// De zaal heeft één lang zadeldak achter gemetselde kopgevels.
const ridgeY = .26;
const naveRidge = 14.17;
const naveRoof = [[0,1.016,naveRidge-1.016*ridgeY], [0,-1.03,naveRidge+1.03*ridgeY]];
const nave = roofed([
  [-10.73,-5.43],[-5.46,-5.62],[4.61,-5.63],[10.31,-5.76],[10.30,6.07],[-10.73,6.05],
],naveRoof);
const gableCoping = (x) => roofed(rect(x-.14,-5.58,x+.16,6.09),
  naveRoof.map(([a,b,c])=>[a,b,c+.17]));
const gableStops = [-10.71,10.28].map(x => loft([
  [rect(x-.105,-.18,x+.11,.69),13.46],
  [rect(x-.40,-.28,x+.41,.79),14.27],
  [rect(x-.37,-.24,x+.38,.75),14.59],
]));

// Drie lage, platte aanbouwen, met de eigen knikken uit de BAG-contour.
const westAnnex = roofed([
  [-12.33,-5.40],[-10.71,-5.37],[-5.42,-5.53],[-5.44,-8.11],[-12.30,-8.12],
],[[ -.009,.017,5.75]]);
const southAnnex = roofed([
  [3.86,-11.01],[10.31,-10.91],[10.31,-5.52],[4.47,-5.56],[3.83,-6.84],
], [[-.006,-.007,5.50]]);
const eastAnnex = roofed(rect(10.21,2.52,11.92,4.52),[[-.009,-.006,5.47]]);

// Bellantaarn met achthoekige schacht en spits aan de middennok.
// De galmnissen houden de centrale houten kern stevig op 1:1000.
const rider = [-.24,.26];
const octagon = (r) => circle(rider,r,8,Math.PI/8);
const foot = octagon(1.09);
const drum = octagon(.90);
const crown = octagon(1.04);
const riderTip = 20.20;
const bellTower = union([
  loft([[foot,13.01],[foot,14.53],[drum,14.76]]),
  prism(drum,z(14.55),z(16.33)),
  loft([[drum,16.05],[crown,16.27],[crown,16.36]]),
  loft([[crown,16.34],[octagon(.64),16.82]]),
  hull([...ring3(octagon(.64),z(16.79)),[...rider,z(riderTip)]]),
]);

function archRecess([x,y],[nx,ny],width,sill,apex,depth,crownHeight) {
  const r = width/2;
  const rim = (d,drop) => {
    const arch = Array.from({length:11},(_,i) => {
      const a=i*Math.PI/10;
      return [r*Math.cos(a),apex-crownHeight*(1-Math.sin(a))-drop];
    });
    return [[-r,sill],[r,sill],...arch].map(([w,h]) =>
      [x+nx*d-ny*w,y+ny*d+nx*w,z(h)]);
  };
  return hull([...rim(.18,-.21),...rim(0,0),...rim(-depth,1.24*depth)]);
}
const west = [-1,0];
const niches = [
  archRecess([-10.87,.26],west,1.36,2.94,5.70,.57,.60),
  archRecess([-10.87,-2.61],west,1.29,4.84,8.15,.42,.55),
  archRecess([-10.87,3.12],west,1.29,4.84,8.15,.42,.55),
  archRecess([-10.87,.26],west,.87,9.33,11.67,.37,.45),
  archRecess([-10.87,.26],west,.85,6.47,7.02,.29,.05),
  archRecess([-12.31,-6.84],west,1.25,2.90,5.12,.31,.05),
];
for(const x of [-8.54,-4.31,-.06,4.19,8.39]) {
  const south = x < -5.44 ? -5.51 : x < 4.61 ? -5.63 : -5.69;
  niches.push(archRecess([x,6.06],[0,1],1.38,4.85,8.08,.38,.62));
  niches.push(archRecess([x,south],[0,-1],1.38,4.85,8.08,.36,.62));
}
function belfryNiche(nx,ny) {
  const r=.90*Math.cos(Math.PI/8);
  const outline = [[-.21,14.93],[.21,14.93],[.21,15.58],[0,15.89],[-.21,15.58]];
  const ring = (d,drop) => outline.map(([w,h]) =>
    [rider[0]+nx*(r+d)-ny*w,rider[1]+ny*(r+d)+nx*w,z(h-drop)]);
  return hull([...ring(.17,-.23),...ring(0,0),...ring(-.17,.23)]);
}
for(let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  niches.push(belfryNiche(Math.cos(a),Math.sin(a)));
}
const church = union([nave,gableCoping(-10.72),gableCoping(10.25),...gableStops,westAnnex,southAnnex,eastAnnex,bellTower])
  .subtract(union(niches)).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.0809100000001618";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Hersteld Hervormde kerk",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-13,3],[-10,7],[-5,7],[0,7],[5,7],[10,7],[12,-7],[-1,-7],[-8,-9],[-13,-7]],
    replacesBuildings: [bag],
    description: "Zaalkerk aan de Zuidhollandsedijk in Kaatsheuvel met gemetselde kopgevels, rondboogvensters, centrale houten dakruiter en drie lage aanbouwen. +X loopt langs de nok vanaf de westelijke voorgevel.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,riderTipNapM:riderTip},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.loonopzand.nl/fileadmin/redacteuren/internet/Verhuizen-Wonen-Belastingen/Projecten/Kerkenvisie/16.a._Bijlage_1._Vast_te_stellen_Kerkenvisie_Loon_op_Zand.pdf#page=39",
      "https://breda-en-omgeving.nl/fotos-kaatsheuvel-deel-1.htm",
      "https://www.hersteldhervormdekerk.nl/hhk/gemeenten/hersteld-hervormde-gemeente-loon-op-zand",
    ],
  },
});
