// Parkkerk, sinds 2007 het Orgelpark. +X loopt vanaf het Vondelpark naar de pastorie.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'parkkerk-amsterdam';
const origin = [119646,485899];
const angle = 110 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.25;
const base = -.70;
const z = nap => nap - groundNap;

const outline = [
  [-4.53,-13.33],[-4.53,-12.75],[.15,-12.75],[.15,-13.34],[5.36,-13.33],
  [5.36,-12.75],[10.67,-12.75],[10.67,-13.75],[16.62,-13.75],[16.59,-6.59],
  [11.60,-6.57],[11.55,7.77],[16.55,7.75],[16.53,12.40],[5.11,12.21],
  [5.14,10.19],[1.42,10.13],[1.39,12.15],[-5.84,12.03],[-5.81,10.01],
  [-9.53,9.95],[-9.56,11.97],[-19.67,11.80],[-19.60,7.74],[-16.25,7.79],
  [-16.13,-6.96],[-15.60,-6.96],[-15.55,-12.75],[-9.77,-12.75],[-9.77,-13.30],
];
const footprint = prism(outline,base,z(30));

function roofed(plan,planes) {
  let solid = prism(plan,base,z(30));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Centraalbouw onder vier steile tentvlakken. Drie risalieten hebben een zadeldak.
const tent = range(-16.42,-12.98,11.82,12.32,[
  [1.221,-.001,30.090],[-1.228,.003,24.984],[.001,1.239,26.990],[-.006,-1.228,28.211],
]);
const streetGable = range(-9.91,-13.36,5.84,-6.28,[
  [.573,-.007,20.282],[-.576,-.008,17.854],
]);
const parkGable = range(-16.31,-7.21,-8.92,8.69,[
  [-.011,.572,18.675],[-.021,-.581,19.231],
]);
const northGable = range(4.72,-7.31,11.70,8.35,[
  [0,.574,18.810],[.016,-.587,19.346],
]);
const church = union([tent,streetGable,parkGable,northGable]);

// Lagere toegangsvleugels, pastorie en het bouwdeel achter het kerkschip.
const parkPortico = range(-19.73,7.67,-15.19,11.94,[[.873,.120,19.688],[.061,.895,-1.970]]);
const westLink = range(-12.27,8.30,5.24,12.35,[[.006,-.782,20.627]]);
const westReturns = [
  range(-8.79,7.78,-5.70,10.06,[[-.020,-2.022,30.857]]),
  range(1.33,8.18,5.55,11.60,[[-.080,-1.838,29.731]]),
];
const residence = range(8.69,-13.82,16.71,-6.54,[
  [.580,-.016,5.055],[-.558,-.028,20.511],[.006,-1.223,1.616],
]);
const northAnnex = range(11.25,7.68,16.62,12.52,[[.016,.011,6.935]]);
const body = union([prism(outline,base,z(4.72)),church,parkPortico,westLink,...westReturns,residence,northAnnex])
  .intersect(footprint);

// De achtzijdige dakruiter heeft een open galerij en een geknikte leien bekroning.
const [tx,ty] = [-2.20,.54];
const oct = r => circle([tx,ty],r,8,Math.PI/8);
const roofTurretBase = hull([
  ...ring3(oct(2.40),z(23.26)),...ring3(oct(2.48),z(26.56)),...ring3(oct(2.48),z(27.79)),
]);
const lantern = prism(oct(2.47),z(27.40),z(32.72));
const lanternEaves = hull([
  ...ring3(oct(2.40),z(31.62)),...ring3(oct(2.93),z(32.50)),...ring3(oct(2.93),z(33.07)),
]);
const spireShoulder = hull([...ring3(oct(2.88),z(32.94)),...ring3(oct(1.24),z(35.05))]);
const spire = hull([...ring3(oct(1.30),z(34.85)),[tx,ty,z(45.87)]]);
const vents = [
  prism(oct(1.52),z(27.84),z(30.76)),
  hull([...ring3(oct(1.52),z(30.61)),...ring3(oct(1.52),z(30.84)),[tx,ty,z(33.02)]]),
];
for (let i=0;i<8;i++) {
  const phi=(i+1)*Math.PI/4;
  const nx=Math.cos(phi),ny=Math.sin(phi);
  const a=2.47*Math.cos(Math.PI/8);
  const profile=[[-.48,27.90],[.48,27.90],[.48,30.86],[0,31.82],[-.48,30.86]];
  vents.push(hull([-.97,.51].flatMap(d=>profile.map(([t,h])=>[
    tx+(a+d)*nx-ny*t,ty+(a+d)*ny+nx*t,z(h),
  ]))));
}

// Twee compacte landingen en een hoofdstoep aan de straatzijde.
const steps = [
  prism(rect(-4.18,-15.05,-.10,-13.18),base,z(.35)),
  prism(rect(-4.18,-14.53,-.10,-13.06),base,z(.75)),
  prism(rect(-4.18,-14.05,-.10,-13.05),base,z(1.22)),
  prism(rect(-4.18,-13.55,-.10,-12.70),base,z(1.72)),
];

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const shape=[[-width/2,sill],[width/2,sill]];
  for (let i=0;i<=8;i++) {
    const a=Math.PI*i/8;
    shape.push([Math.cos(a)*width/2,spring+Math.sin(a)*rise]);
  }
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.23,0),...ring(-depth,1.78*(depth+.23))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring=(d,radius,drop)=>circle([0,nap-drop],radius,16).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.23,r,0),...ring(-depth,r*.91,1.78*(depth+.23))]);
}

const relief = [
  niche([-2.14,-12.75],[0,-1],2.42,1.71,4.27,.12,.59),
  niche([-12.29,-12.75],[0,-1],1.28,.04,2.52,.40,.34),
  niche([7.98,-12.75],[0,-1],1.28,.05,2.52,.40,.34),
  niche([13.67,-13.75],[0,-1],1.74,.22,2.73,.63,.40),
  roundNiche([-12.29,-12.75],[0,-1],6.82,.85,.39),
  roundNiche([7.98,-12.75],[0,-1],6.85,.85,.39),
  roundNiche([-16.15,-9.41],[-1,0],6.77,.82,.39),
];
for (const [x,y,nx,ny] of [[-2.14,-13.08,0,-1],[-16.16,.60,-1,0],[11.58,.59,1,0]]) {
  for (const s of [-1.52,0,1.52]) {
    const apex = s===0?15.77:15.10;
    relief.push(niche([x-ny*s,y+nx*s],[nx,ny],1.18,4.85,apex-.89,.89,.52));
  }
  for (const s of [-4.62,4.62]) {
    relief.push(niche([x-ny*s,nx===0?-13.32:y+nx*s],[nx,ny],1.26,5.43,12.39,.89,.49));
  }
}
for (const h of [5.16,8.96]) {
  relief.push(niche([13.67,-13.75],[0,-1],2.36,h,h+2.01,.22,.38));
}

const model = union([body,roofTurretBase,lantern,lanternEaves,spireShoulder,spire,...steps])
  .subtract(union([...relief,...vents]));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 7 || parts.length !== 1) {
  throw new Error('Gesloten kerkvolume met acht open lantaarnvelden verwacht: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Parkkerk / Orgelpark (Amsterdam)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-21,-7],[-19,-10],[-18,-14],[-15,-14],[-7,-14],[2,-14.5],[17,-14.5],
      [17,5],[17,7],[15,14],[12,14],[9,14],[6,14],[3,14],[0,14],[-3,14],[-6,14],
      [-9,14],[-12,14],[-15,14],[-18,14],[-21,12],[-22,8],[-22,4],[-19,-4]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012082170'],
    description: 'Centraalbouw van E.A.C. Roest uit 1918 met tentdak, open achtzijdige dakruiter en aangebouwde pastorie, sinds 2007 het Orgelpark.',
    realWorld: {groundNapM:groundNap,tentRoofTipNapM:27.55,gableRidgeNapM:19.2,
      lanternTopNapM:33.07,dakruiterTipNapM:45.87,bagFootprintM2:750.79},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/492090',
      'https://stadsherstel.nl/monumenten/orgelpark/',
      'https://www.orgelpark.nl/over-het-gebouw',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012082170',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Parkkerk_(Amsterdam)',
    ],
  },
});
