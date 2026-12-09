import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'de-opgang-emmen';
const origin = [256338,532139];
const angle = 1.81 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 20.10;
const base = -.34;
const z = nap => nap - groundNap;

// De lage zalen staan aaneen om de hogere kerkzaal; de muren volgen BAG.
const northRooms = prism(rect(-19.19,10.64,.97,22.96),base,z(23.34));
const foyer = prism(rect(-15.27,-5.07,1.04,10.78),base,z(23.36));
const southRooms = prism(rect(-11.23,-13.16,13.12,6.99),base,z(23.33));
const eastRooms = prism(rect(4.95,6.90,13.12,9.54),base,z(23.31));

// De kerkzaal heeft één lessenaarsdak. Noordelijk licht komt via de hoge gevel.
const navePlan = [[-7.16,-4.80],[5.08,-4.86],[5.22,7.02],[-7.16,7.18]];
const nave = hull([
  ...ring3(navePlan,base),
  [-7.16,-4.80,z(23.74)],[5.08,-4.86,z(23.74)],
  [5.22,7.02,z(27.59)],[-7.16,7.18,z(27.65)],
]);
const linkPlan = [[-7.16,7.12],[-7.16,9.98],[-11.34,11.21],
  [-11.11,7.35],[-9.24,6.82],[-7.68,7.19]];
const roofLink = hull([
  ...ring3(linkPlan,z(23.24)),
  [-7.16,7.12,z(24.68)],[-7.16,9.98,z(23.80)],[-11.34,11.21,z(23.44)],
  [-11.11,7.35,z(24.63)],[-9.24,6.82,z(24.77)],[-7.68,7.19,z(24.67)],
]);

// De los ogende luifel heeft een gereduceerde, schuine onderkant voor 1:1000.
const entrance = prism(rect(-22.45,7.87,-15.08,11.56),base,z(23.10));
const passage = [[8.81,base-.12],[10.61,base-.12],[10.61,z(21.57)],
  [9.71,z(22.69)],[8.81,z(21.57)]];
const openEntry = hull([-22.56,-15.18].flatMap(x=>passage.map(([y,h])=>[x,y,h])));

// Het brede L-vormige ventilatiekanaal wordt als ondiep dakdetail weergegeven.
const duct = union([
  box(-4.04,-10.51,z(23.27),8.82,-9.69,z(23.69)),
  box(8.06,-10.48,z(23.27),8.88,2.54,z(23.71)),
]);
const roofVents = [
  box(7.84,.85,z(23.27),9.16,2.59,z(24.04)),
  box(-9.44,-4.53,z(23.27),-8.32,-3.44,z(23.83)),
];

function panel([x,y],[nx,ny],width,sill,top,depth) {
  function face(distance,extra) {
    return [[-width/2,sill],[width/2,sill],[width/2,top+extra],[-width/2,top+extra]]
      .map(([u,h])=>[x+nx*distance-ny*u,y+ny*distance+nx*u,z(h)]);
  }
  return hull([...face(-depth,0),...face(.28,depth+.34)]);
}
const cuts = [
  openEntry,
  panel([-15.26,9.71],[-1,0],1.53,20.14,22.12,.41),
  panel([-7.16,5.04],[-1,0],1.19,24.49,26.29,.34),
  panel([5.19,4.78],[1,0],1.12,24.31,26.32,.37),
  panel([-7.16,3.55],[-1,0],.73,24.20,25.89,.32),
  panel([-.34,-13.16],[0,-1],1.75,20.95,22.22,.32),
  panel([5.10,-13.16],[0,-1],1.75,20.95,22.22,.32),
  panel([12.05,9.54],[0,1],1.12,20.15,22.02,.37),
];
for (const y of [12.13,13.87,15.61,19.36,21.02]) {
  cuts.push(panel([-19.19,y],[-1,0],1.20,20.88,22.19,.33));
}
for (const y of [-3.61,-1.62,.39,2.27,4.18]) {
  cuts.push(panel([-15.27,y],[-1,0],1.13,20.88,22.24,.33));
}
for (const y of [-10.49,-7.65,-4.81,2.20,5.16]) {
  cuts.push(panel([13.12,y],[1,0],1.60,20.83,22.11,.34));
}
for (const x of [-15.31,-11.43,-7.42,-3.36]) {
  cuts.push(panel([x,22.96],[0,1],1.77,20.92,22.14,.33));
}
const church = union([
  northRooms,foyer,southRooms,eastRooms,nave,roofLink,entrance,duct,...roofVents,
]).subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base).filter(face=>face.area>.01);
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0||unsupported.length) {
  throw new Error(JSON.stringify({
    status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>part.boundingBox()),unsupported,
  }));
}
await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'De Opgang (Emmen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-22.50,16.0],[-13.50,24.05],[-17.42,-2.80],[3.25,-14.62],[14.54,1.23]],
    replacesBuildings:['NL.IMBAG.Pand.0114100000212051'],
    description:'Wijkkerk in Bargeres met een lessenaarsdak boven de kerkzaal, een voorluifel en omliggende lage zalen.',
    realWorld:{
      address:'Mantingerbrink 199, Emmen',groundNapM:groundNap,naveRoofNapM:27.65,
      lowRoofNapM:23.34,constructionYear:1976,
    },
    sources:[
      'https://deopgang-emmen.nl/contact/',
      'https://www.orgelsindrenthe.nl/nederlands/emmen22.html',
      'https://reliwiki.nl/index.php/Emmen,_Mantingerbrink_199_-_De_Opgang',
      'https://www.openstreetmap.org/way/257967564',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0114100000212051',
      'https://www.ahn.nl/dataroom',
    ],
  },
});

