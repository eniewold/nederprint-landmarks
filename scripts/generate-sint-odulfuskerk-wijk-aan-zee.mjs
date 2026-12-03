// Rooms-katholieke Sint-Odulfuskerk, Wijk aan Zee, met de aangebouwde pastorie.
// De footprint, dakvlakken en torenomtrek volgen BAG, 3DBAG en AHN.
// De zes dakkapellen, traptoren en gevelnissen volgen de buitenfoto's.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-odulfuskerk-wijk-aan-zee';
const origin=[100881,500866];
const angle=70.30*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=7.68;
const base=-.52;
const z=nap=>nap-groundNap;
const naveY=-.60;
const naveRidge=24.49;
const spireShoulder=27.54;
const spireTip=[-15.31,-.23,42.84];

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,40));
}
const gabledY=(ridge,height,s)=>[[0,s,height-s*ridge],[0,-s,height+s*ridge]];
const gabledX=(ridge,height,s)=>[[s,0,height-s*ridge],[-s,0,height+s*ridge]];
const nave=roofed(rect(-14.00,-6.65,12.27,5.27),gabledY(naveY,naveRidge,1.467));
const choir=roofed([
  [11.88,-4.40],[14.78,-4.39],[16.65,-2.14],[16.71,-1.69],
  [16.70,.41],[16.50,.90],[14.95,2.48],[14.78,3.10],[11.88,3.10],
],[
  ...gabledY(-.60,22.94,1.46),
  [-1.12,0,22.94 + 1.12*12.00],
  [-.955,-.955,22.92 + .955*12.43 - .955*.60],
  [-1.19,.53,22.87 + 1.19*12.43 + .53*.60],
]);

const eastSidePorch=roofed(rect(-1.27,-7.83,3.47,-6.53),[[-.009,.099,11.31]]);
const eastChoirWing=roofed(rect(11.46,-6.64,16.80,-3.98),[[0,1.252,19.28]]);
const eastRearChapel=roofed([
  [15.30,-6.55],[16.77,-6.55],[16.77,-9.33],[19.47,-9.33],[19.47,-4.31],[15.33,-4.31],
],gabledX(17.94,12.36,1.15));
const rearChimney=box(11.64,-6.49,z(10.45),12.65,-5.38,z(25.15));
const westVestry=box(12.09,2.74,base,16.72,6.97,z(12.06));
const westLink=box(8.13,5.06,base,14.06,10.91,z(10.98));

const rectoryY=10.12;
const rectoryRidge=18.81;
const rectory=roofed(rect(-2.78,5.18,8.35,15.31),[
  ...gabledY(rectoryY,rectoryRidge,.260),
  [0,1.55,15.90-1.55*5.18],[0,-1.55,15.90+1.55*15.31],
  [1.50,0,15.96+1.50*2.78],[-1.50,0,15.99+1.50*8.35],
]);
const rectoryGable=roofed(rect(-3.02,9.05,-1.54,11.23),gabledY(10.14,18.79,1.37));

const dormer=(x,y,n,nap)=>roofed(
  rect(x-.56,Math.min(y-n*1.35,y+n*.54),x+.56,Math.max(y-n*1.35,y+n*.54)),
  gabledX(x,nap,1.12),
);
const dormers=[
  dormer(-6.14,1.45,1,22.46),dormer(7.23,1.45,1,22.50),dormer(.48,3.82,1,19.91),
  dormer(-6.14,-2.67,-1,22.44),dormer(7.23,-2.67,-1,22.50),dormer(.48,-5.03,-1,19.91),
];

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
function buttress(at,width,reach,knee,head,foot=groundNap+base) {
  return hull([
    ...ring3([at(-width/2,-.26),at(width/2,-.26),at(width/2,reach),at(-width/2,reach)],z(foot)),
    ...ring3([at(-width/2,reach),at(width/2,reach)],z(knee)),
    ...ring3([at(-width/2,-.26),at(width/2,-.26)],z(head)),
  ]);
}
const navePiers=[-13.81,-9.28,-5.29,3.46,7.34,11.95].flatMap(x=>[
  buttress(face(x,-6.64,0,-1),.98,.92,14.05,15.46),
  buttress(face(x,5.26,0,1),.98,.92,13.89,15.49),
]);
const endPiers=[
  buttress(face(-13.83,-6.31,-Math.SQRT1_2,-Math.SQRT1_2),1.01,1.11,14.20,17.26),
  buttress(face(-13.85,4.92,-Math.SQRT1_2,Math.SQRT1_2),1.01,1.07,14.22,17.28),
  buttress(face(14.97,-3.60,.91,-.41),.94,.83,15.52,16.91),
  buttress(face(16.65,-1.76,.91,-.41),.97,.83,15.66,17.39),
  buttress(face(16.62,.49,.92,.39),.97,.85,15.67,17.38),
  buttress(face(14.97,2.39,.91,.41),.94,.83,15.58,16.94),
];

const towerX=-15.96;
const towerY=-.81;
const towerR=2.22;
const chamfered=(cx,cy,r,c)=>{
  const t=r-c;
  return [[-t,-r],[t,-r],[r,-t],[r,t],[t,r],[-t,r],[-r,t],[-r,-t]]
    .map(([x,y])=>[x+cx,y+cy]);
};
const towerSquare=r=>rect(towerX-r,towerY-r,towerX+r,towerY+r);
const tower=prism(towerSquare(towerR),base,z(spireShoulder+.09));
const towerCrown=hull([
  ...ring3(towerSquare(2.16),z(26.87)),
  ...ring3(towerSquare(2.38),z(27.29)),
  ...ring3(towerSquare(2.36),z(spireShoulder)),
]);
const towerPiers=[
  [-17.79,-2.91,-Math.SQRT1_2,-Math.SQRT1_2],
  [-17.79,1.23,-Math.SQRT1_2,Math.SQRT1_2],
  [-14.04,-2.91,Math.SQRT1_2,-Math.SQRT1_2],
  [-14.04,1.23,Math.SQRT1_2,Math.SQRT1_2],
].map(([x,y,nx,ny])=>buttress(face(x,y,nx,ny),.93,.69,19.95,21.52));
const entrance=roofed(rect(-18.59,-2.18,-17.98,.57),gabledY(towerY,13.68,1.40));
const entrySteps=[
  box(-19.02,-2.34,base,-18.04,.73,z(7.93)),
  box(-18.87,-2.28,base,-18.04,.67,z(8.16)),
];

const stairX=-15.30, stairY=-3.64;
const stairOutline=chamfered(stairX,stairY,1.02,.52);
const stairTower=union([
  prism(stairOutline,base,z(23.62)),
  hull([...ring3(stairOutline,z(23.52)),[stairX+.07,stairY+.04,z(25.85)]]),
]);
const spireSkirt=hull([
  ...ring3(chamfered(towerX,towerY,2.30,.04),z(spireShoulder-.12)),
  ...ring3(chamfered(-15.84,-.86,1.53,.67),z(30.87)),
]);
const spireNeedle=hull([
  ...ring3(chamfered(-15.84,-.86,1.52,.67),z(30.81)),
  [spireTip[0],spireTip[1],z(spireTip[2])],
]);

function lancet(at,width,sill,spring,crown,depth=.34) {
  const edge=width/2;
  const outline=[
    [-edge,sill],[edge,sill],[edge,spring],[.59*edge,crown-.30*(crown-spring)],
    [0,crown],[-.59*edge,crown-.30*(crown-spring)],[-edge,spring],
  ];
  const section=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...section(-depth,-.43),...section(.37,.52)]);
}
function disc(at,r,centre,depth=.31) {
  const section=(d,rise)=>Array.from({length:16},(_,i)=>{
    const a=i*Math.PI/8;
    const s=Math.sin(a);
    return [...at(r*Math.cos(a),d),z(centre+r*s+rise*Math.max(s,0))];
  });
  return hull([...section(-depth,-.36),...section(.37,.48)]);
}
function window(at,width,sill,head,depth=.29) {
  const edge=width/2;
  const section=(d,rise)=>[[-edge,sill],[edge,sill],[edge,head+rise],[-edge,head+rise]]
    .map(([u,h])=>[...at(u,d),z(h)]);
  return hull([...section(-depth,-.39),...section(.33,.45)]);
}
const windows=[
  lancet(face(-18.59,towerY,-1,0),1.88,8.13,10.65,12.08,.40),
  lancet(face(-18.18,towerY,-1,0),2.02,13.03,17.90,19.62,.38),
  lancet(face(-14.00,3.42,-1,0),1.62,10.76,14.19,16.40,.32),
  lancet(face(-14.00,-4.81,-1,0),1.62,10.72,14.13,16.28,.32),
  lancet(face(stairX,-4.66,0,-1),.91,12.27,13.42,14.06),
  lancet(face(stairX,-4.66,0,-1),.91,18.22,20.36,21.12),
  lancet(face(19.47,-6.79,1,0),1.01,8.61,10.07,11.16,.33),
  window(face(16.72,5.37,1,0),1.20,8.83,10.98),
];
for (const x of [-11.56,-7.34,-3.31,.84,5.35,9.58]) {
  for (const shift of [-.50,.50]) {
    windows.push(lancet(face(x+shift,-6.65,0,-1),.88,9.86,12.62,14.31,.35));
  }
}
for (const x of [-11.37,-7.10,-3.39,9.35]) {
  windows.push(lancet(face(x,5.27,0,1),1.65,9.85,12.70,14.38,.36));
}
for (const [x,y,nx,ny] of [
  [14.14,-4.39,0,-1],[15.72,-3.32,.78,-.63],[16.71,-.64,1,0],
  [15.73,1.68,Math.SQRT1_2,Math.SQRT1_2],[14.05,3.10,0,1],
]) {
  windows.push(lancet(face(x,y,nx,ny),1.03,11.35,14.20,15.73,.34));
}

const towerFaces=[
  face(towerX-towerR,towerY,-1,0),
  face(towerX,towerY-towerR,0,-1),
  face(towerX,towerY+towerR,0,1),
];
for (const [i,at] of towerFaces.entries()) {
  for (const shift of i===1 ? [-.81] : [-.52,.52]) {
    windows.push(lancet((u,d)=>at(u+shift,d),.87,21.20,23.40,24.38,.42));
  }
  windows.push(disc(at,.64,25.39,.34));
}
windows.push(disc(face(towerX+towerR,towerY,1,0),.64,25.46,.32));
const frontRectory=face(-2.78,10.14,-1,0);
for (const u of [-3.61,-2.11,2.07,3.58]) {
  windows.push(window((s,d)=>frontRectory(u+s,d),1.06,8.79,11.37));
  windows.push(window((s,d)=>frontRectory(u+s,d),1.06,12.42,15.03));
}
windows.push(
  lancet(face(-3.02,10.14,-1,0),1.13,12.21,15.40,16.55),
  lancet(face(-3.02,10.14,-1,0),1.17,8.14,10.35,11.16),
  ...[-.88,2.75,6.24].flatMap(x=>[
    window(face(x,15.31,0,1),1.17,8.80,11.50),
    window(face(x,15.31,0,1),1.17,12.44,14.98),
  ]),
  ...[8.25,10.40,12.51].flatMap(y=>[
    window(face(8.35,y,1,0),1.04,8.78,11.40),
    window(face(8.35,y,1,0),1.04,12.26,14.90),
  ]),
);

const church=union([
  nave,choir,eastSidePorch,eastChoirWing,eastRearChapel,rearChimney,westVestry,westLink,
  rectory,rectoryGable,...dormers,...navePiers,...endPiers,
  tower,towerCrown,...towerPiers,entrance,...entrySteps,stairTower,spireSkirt,spireNeedle,
]).subtract(union(windows));
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const steepFaces=downFaces(church,base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Sint Odulfuskerk (Wijk aan Zee)',origin,xAxis,groundOffsetMetres:-.05,
    groundHeight:groundNap,
    groundSamplePoints:[[-19.1,0],[-19.1,-3.5],[-15.3,-5.7],[8.2,-7.2],[12,-8.2],[16,-8],
      [20,-8],[20,-4],[18,3],[18,6],[15,11],[.3,16],[-4,14],[-5,7.4],[-9,7.03],[-12,6.42],[-15,5.7]],
    replacesBuildings:['NL.IMBAG.Pand.0375100000020072'],
    description:'Neogotische eenbeukige katholieke kerk uit 1890 met vijfzijdige apsis, traptorentje en aangebouwde pastorie.',
    realWorld:{
      municipalMonument:'G45',completion:1890,architect:'C.L.M. Robbers',groundNapM:groundNap,
      naveRidgeNapM:naveRidge,rectoryRidgeNapM:rectoryRidge,spireShoulderNapM:spireShoulder,
      spireTopNapM:spireTip[2],spireTopMeasuredNapM:43.28,
    },
    sources:[
      'https://www.planviewer.nl/imro/files/NL.IMRO.0375.BPWijkaanZee2016-VG01/b_NL.IMRO.0375.BPWijkaanZee2016-VG01_tb3.pdf',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0185.php',
      'https://tipwijkaanzee.nl/er-op-uit/ontdekkingstocht/',
      'https://commons.wikimedia.org/wiki/Category:Sint_Odulphuskerk_(Wijk_aan_Zee)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0375100000020072',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
