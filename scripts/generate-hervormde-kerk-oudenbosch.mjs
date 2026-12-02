import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "hervormde-kerk-oudenbosch";
const origin = [95347,400424];
const angle = -21.79*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.30;
const base = -.40;
const z = (nap) => nap-groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,bottom,z(23)));
}
function loft(sections) {
  return hull(sections.flatMap(([ring,height])=>ring3(ring,z(height))));
}

// Langsdak met een afzonderlijk schuine achterzijde en een klein dakluik.
const naveRidge = 15.55;
const nave = roofed([
  [-12.02,-3.93],[2.52,-3.94],[2.86,-3.82],[2.97,4.78],[2.76,4.92],[-12.02,4.93],
],[[0,1.155,naveRidge-1.155*.62],[0,-1.226,naveRidge+1.226*.62],[-1.524,0,14.61]]);
const rearRoofHatch = roofed(rect(.27,-.28,1.22,.84),[[-.61,0,14.98]],z(12.55));
const frontV = .50;
const frontHalfProfile = [
  [-4.43,10.24],[-4.18,10.24],[-4.18,10.67],[-3.86,10.67],[-3.86,11.02],[-3.56,11.02],
  [-3.56,11.39],[-3.22,11.39],[-3.22,11.76],[-2.90,11.76],[-2.90,12.12],[-2.58,12.12],
  [-2.58,12.50],[-2.25,12.50],[-2.25,12.87],[-1.93,12.87],[-1.93,13.23],[-1.58,13.23],
  [-1.58,13.65],[-1.23,13.65],[-1.23,14.10],[-.93,14.10],[-.93,14.62],[-.76,14.62],
  [-.76,16.58],
];
const frontOutline = [
  [frontV-4.43,base],[frontV+4.43,base],
  ...frontHalfProfile.map(([v,h])=>[frontV-v,z(h)]),
  ...frontHalfProfile.slice().reverse().map(([v,h])=>[frontV+v,z(h)]),
];
const frontGable = prism(frontOutline,-12.15,-11.71).transform([0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1]);

// Consistorie en lagere, schuin verlopende strook aan de zuidkant.
const vestry = roofed([
  [2.67,-4.43],[12.10,-3.57],[13.07,-3.29],[13.16,2.49],[3.73,2.64],[3.73,4.77],[2.77,4.79],
],[[0,-.013,7.36]]);
const vestryStrip = roofed([
  [2.49,-5.91],[5.32,-5.40],[8.52,-4.61],[12.10,-3.57],[3.23,-4.31],[2.52,-4.20],
],[[0,0,6.51]]);

// De vierkante voet gaat over in de kleine achtkante lantaarn en de ingesnoerde spits.
const rider = [-10.87,.69];
const towerFoot = rect(-12.04,-.42,-9.77,1.80);
const baseShaft = prism(towerFoot,z(13.54),z(17.02));
const capLower = rect(-12.12,-.50,-9.69,1.88);
const lantern = circle(rider,.90,8,Math.PI/8);
const roofLip = circle(rider,1.10,8,Math.PI/8);
const needleFoot = circle(rider,.62,8,Math.PI/8);
const towerApron = loft([[towerFoot,16.83],[capLower,17.04],[lantern,17.52]]);
const lanternCore = prism(lantern,z(17.40),z(18.86));
const lanternRoof = loft([[lantern,18.68],[roofLip,18.96],[roofLip,19.09],[needleFoot,19.31]]);
const towerTip = 22.60;
const needle = hull([...ring3(needleFoot,z(19.22)),[...rider,z(towerTip)]]);

function buttress(u,v,dir) {
  return hull([...ring3(rect(u-.45,Math.min(v-dir*.24,v+dir*.41),u+.45,Math.max(v-dir*.24,v+dir*.41)),base),
    [u-.45,v+dir*.41,z(9.42)],[u+.45,v+dir*.41,z(9.42)],
    [u-.45,v-dir*.24,z(10.24)],[u+.45,v-dir*.24,z(10.24)]]);
}
const buttresses = [-11.22,-7.41,-3.58,.22].flatMap(x=>[buttress(x,4.93,1),buttress(x,-3.93,-1)]);

// De classicistische deuromlijsting draagt een kroonlijst met een afgeschuinde onderkant.
const jambs = [-.52,1.54].map(v=>prism(rect(-12.34,v-.20,-12.06,v+.20),base,z(6.75)));
const doorCrown = loft([
  [rect(-12.06,-.73,-11.98,1.73),6.88],[rect(-12.34,-.77,-11.98,1.77),7.21],
  [rect(-12.34,-.77,-11.98,1.77),7.35],
]);

function arch([u,v],[nx,ny],width,sill,apex,depth,crownHeight=width/2) {
  const r = width/2;
  const edge = (d,drop) => [[-r,sill],[r,sill],
    ...Array.from({length:13},(_,i)=>[r*Math.cos(i*Math.PI/12),apex-crownHeight+crownHeight*Math.sin(i*Math.PI/12)-drop]),
  ].map(([w,h]) => [u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...edge(.34,-.42),...edge(0,0),...edge(-depth,1.27*depth)]);
}
function rectangularNiche([u,v],[nx,ny],width,sill,top,depth) {
  const rim = (d,drop) => [[-width/2,sill],[width/2,sill],[width/2,top-drop],[-width/2,top-drop]]
    .map(([w,h])=>[u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...rim(.27,-.35),...rim(0,0),...rim(-depth,1.30*depth)]);
}
function circleNiche([u,v],height,radius,depth) {
  const rim = (d,r) => circle([v,height],r,28).map(([y,h])=>[u-d,y,z(h)]);
  return hull([...rim(.23,radius+.12),...rim(0,radius),...rim(-depth,radius-1.29*depth)]);
}
const west = [-1,0], south = [0,-1], north = [0,1], east = [1,0];
const niches = [
  arch([-12.16,.50],west,1.60,3.55,6.48,.57,.80),
  arch([-12.16,.50],west,1.50,7.46,9.20,.34,.75),
  arch([-12.16,-2.16],west,1.36,5.25,9.57,.35,.68),
  arch([-12.16,3.17],west,1.36,5.25,9.57,.35,.68),
  circleNiche([-12.16,.50],13.41,.63,.24),
  rectangularNiche([-12.16,.50],west,.39,15.10,16.01,.22),
];
for (const v of [-.23,.50,1.23]) niches.push(rectangularNiche([-12.16,v],west,.28,10.97,12.39,.18));
for (const u of [-9.31,-5.50,-1.71]) {
  niches.push(arch([u,-3.93],south,1.30,5.50,9.76,.36,.65));
  niches.push(arch([u,4.93],north,1.30,5.50,9.75,.36,.65));
}
for (const [u,v] of [[5.39,2.62],[8.52,2.58],[11.68,2.51]]) {
  niches.push(rectangularNiche([u,v],north,1.17,4.56,6.49,.28));
}
niches.push(rectangularNiche([13.14,-.27],east,1.23,3.63,6.34,.31));
for (let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const normal=[Math.cos(a),Math.sin(a)];
  const face=rider.map((q,j)=>q+.90*Math.cos(Math.PI/8)*normal[j]);
  niches.push(arch(face,normal,.53,17.68,18.57,.19,.24));
}

const church = union([nave,rearRoofHatch,frontGable,vestry,vestryStrip,baseShaft,
  towerApron,lanternCore,lanternRoof,needle,doorCrown,...jambs,...buttresses])
  .subtract(union(niches)).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.1655100000504185";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Hervormde Kerk", origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-13,0],[-13,4],[-4,7],[2,7],[13,3],[-6,-6],[-12,-5]],
    replacesBuildings: [bag],
    description: "Napoleonskerkje in Oudenbosch met tuitgevel, achtkante dakruiter, rondboogvensters en aangebouwde consistorie.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,towerTipNapM:towerTip,
      towerCentreLocalMetres:rider,vestryRoofNapM:7.36},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.pkn-oudenbosch.nl/geschiedenis/kerkgebouw",
      "https://www.pkn-oudenbosch.nl/images/Geschiedenis/Geschiedenis%201613-2013/Jubileumboek_totaal_2e_druk_digitaal_nov._2015__pdf___11-4-2016.pdf#page=54",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Oudenbosch)",
      "https://reliwiki.nl/index.php/Oudenbosch,_Fenkelstraat_24_-_Protestantse_Kerk",
    ],
  },
});
