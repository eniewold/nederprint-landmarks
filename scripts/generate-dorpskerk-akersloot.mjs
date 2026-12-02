import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "dorpskerk-akersloot";
const origin = [110389,508338];
const angle = -12.04 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.08;
const base = -.60;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}
function loft(foot,footHeight,top,topHeight) {
  return hull([...ring3(foot,z(footHeight)),...ring3(top,z(topHeight))]);
}

const naveRidge = 12.78;
const nave = roofed([
  [-10.12,-3.84],[7.87,-3.84],[7.77,4.54],[-10.12,4.49],
], [[-.007,1.178,12.437],[.016,-1.145,13.036]]);

// Consistorie met twee afgeschuinde hoeken, een schilddak en een rechte aansluiting.
const vestry = roofed([
  [7.73,-2.97],[11.65,-2.97],[12.97,-1.67],[12.97,2.63],[11.65,3.96],[7.73,3.96],
], [[-.047,1.05,9.244],[-.047,-1.005,9.951],[-1.475,.036,24.76]]);
const northEntry = roofed([
  [-3.87,4.37],[-1.10,4.40],[-1.18,6.95],[-3.72,6.96],
], [[-.006,-.049,5.003]]);
const chimney = loft(rect(6.78,-.20,7.76,.77),11.75,rect(6.81,-.19,7.75,.73),13.11);

// De houten geveltoren is onderdeel van de westgevel en apart in de BAG geregistreerd.
const tower = [-8.565,.535];
const towerFoot = rect(-10.12,-1.18,-7.01,2.25);
const upperTower = rect(-10.115,-1.157,-7.027,2.231);
const towerBase = prism(towerFoot,base,z(15.10));
const belfry = prism(upperTower,z(14.98),z(18.14));
const waistband = hull([
  ...ring3(upperTower,z(14.85)),...ring3(rect(-10.18,-1.23,-6.97,2.30),z(15.05)),
  ...ring3(rect(-10.18,-1.23,-6.97,2.30),z(15.15)),
]);
const corniceRing = rect(-10.27,-1.33,-6.88,2.40);
const cornice = hull([
  ...ring3(upperTower,z(17.90)),...ring3(corniceRing,z(18.15)),
  ...ring3(corniceRing,z(18.27)),
]);
const towerTip = 25.44;
const spireFoot = circle(tower,1.31,8,Math.PI/8);
const spire = hull([...ring3(spireFoot,z(18.22)),[...tower,z(towerTip)]]);

function archedNiche([u,v],[nx,ny],w,sill,apex,depth,curve=w/2) {
  const half = w/2;
  const section = (d,drop) => [[-half,sill],[half,sill],...Array.from({length:15},(_,i) => {
    const a = i*Math.PI/14;
    return [half*Math.cos(a),apex-curve+curve*Math.sin(a)-drop];
  })].map(([t,h]) => [u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.37,-.43),...section(0,0),...section(-depth,1.40*depth)]);
}
function roundNiche([u,v],[nx,ny],height,radius,depth) {
  const section = (d,r) => circle([0,height],r,24).map(([t,h]) =>
    [u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.26,radius+.37),...section(0,radius),...section(-depth,radius-1.42*depth)]);
}

const front = [-1,0], rear = [1,0], north = [0,1], south = [0,-1];
const openings = [
  archedNiche([-10.12,.52],front,1.40,2.26,4.91,.46,.18),
  ...[-1.85,2.75].map(v=>archedNiche([-10.12,v],front,.98,2.95,4.86,.34,.12)),
  roundNiche([-10.12,.52],front,11.38,.49,.25),
  ...[-1.45,2.32].map(v=>roundNiche([-10.12,v],front,9.39,.55,.27)),
  archedNiche([-2.47,6.957],north,1.44,2.22,4.34,.42,.14),
  roundNiche([-3.80,5.83],front,3.34,.45,.25),
  roundNiche([7.826,.50],rear,10.05,.48,.23),
  ...[-.92,.56,2.00].map(v=>archedNiche([12.97,v],rear,1.02,2.94,5.08,.33,.13)),
  archedNiche([11.00,-2.97],south,1.05,2.91,5.13,.33,.13),
  archedNiche([10.92,3.96],north,1.05,2.91,5.13,.33,.13),
];
for (const u of [-7.17,-2.76,1.65,6.06]) {
  const northWall = 4.49 + (u+10.12)*.05/17.89;
  openings.push(archedNiche([u,northWall],north,1.76,3.73,7.49,.46,.88));
  openings.push(archedNiche([u,-3.84],south,1.76,3.73,7.49,.46,.88));
}
for (const [site,normal] of [
  [[-10.115,.535],front],[[-7.027,.535],rear],
  [[tower[0],2.231],north],[[tower[0],-1.157],south],
]) {
  openings.push(archedNiche(site,normal,1.05,15.40,16.91,.43,.53));
  openings.push(roundNiche(site,normal,17.42,.43,.24));
}

const church = union([nave,vestry,northEntry,chimney,towerBase,belfry,waistband,cornice,spire])
  .subtract(union(openings)).simplify(.004);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bags = ["NL.IMBAG.Pand.0383100000003815","NL.IMBAG.Pand.0383100000041151"];
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Dorpskerk", origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-15,-4],[-14,0],[-13,4],[-8,-7],[-2,-7],[4,-7],[11,-6],[15,-4],[15,3],[10,7],[4,7],[-9,6]],
    replacesBuildings: bags,
    description: "Waterstaatskerk uit 1836 met ronde gevelvensters, houten geveltoren en een lagere consistorie onder schilddak.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,vestryRidgeNapM:9.22,
      towerTipNapM:towerTip,towerCentreLocalMetres:tower},
    sources: [
      ...bags.map(bag=>`https://api.3dbag.nl/collections/pand/items/${bag}`),
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/7087",
      "https://www.castricum.nl/fileadmin/Castricum/documenten-per-onderwerp/kerkenaanpak/Kerkenlandschap-Castricum.pdf#page=19",
      "https://kerkfotografie.nl/dorpskerk-akersloot/",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Akersloot",
    ],
  },
});
