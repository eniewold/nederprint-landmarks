// Hervormde Kerk op Marken, Kerkbuurt 13, A.H.L. Kups, 1903–1904.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-marken';
const origin = [135896, 496956];
const angle = Math.atan2(-0.585,1);
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.90;
const base = 0;
const nap = z => z-groundNap;

function roofed(outline,planes) {
  let solid = prism(outline,base,31);
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-nap(c)/n);
  }
  return solid;
}
function taper(lower,upper,lo,hi) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi))]);
}
function ledge(lower,upper,lo,hi,top) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi)),...ring3(upper,nap(top))]);
}

// De beuken liggen onder een doorlopende kap, met drie schilden over het koor.
const navePlan=[[-8.23,-6.39],[8.86,-6.33],[8.81,6.14],[-8.28,6.31]];
const mainRoof=[[-0.004,-1.148,16.400],[-0.005,1.151,16.545]];
const choirPlan=[[8.47,-6.33],[8.86,-6.33],[10.99,-4.24],[10.95,4.08],
  [8.81,6.14],[8.47,6.14],[6.62,3.96],[6.72,-4.16]];
const roofs=[...mainRoof,[-.819,-.865,21.792],[-1.107,.689,23.920],[-1.824,-.064,28.890]];
const parts=[roofed(navePlan,roofs),roofed(choirPlan,roofs),
];
// Kapvlakken van de twee zijportalen rond de torenvoet.
parts.push(roofed([[-10.69,1.85],[-8.11,1.84],[-8.14,4.58],[-10.69,4.61]],
    [[0.058,-1.682,15.908],[1.908,.006,28.002]]),
  roofed([[-10.53,-4.845],[-8.13,-4.94],[-8.15,-2.14],[-10.55,-2.16]],
    [[-.099,.875,8.952],[1.918,.006,27.846]]));

// Drie torengeledingen, een geprofileerde kaplijst en de ingesnoerde spits.
const towerFoot=[[-11.885,-2.289],[-8.07,-2.33],[-8.09,2.14],[-11.89,2.12]];
const towerLower=rect(-11.77,-2.21,-7.95,2.09);
const towerMid=rect(-11.63,-2.11,-8.04,1.99);
const towerUpper=rect(-11.57,-2.08,-8.06,1.98);
const cap = rect(-11.88,-2.39,-7.79,2.29);
const [tx,ty]=[-9.82,-.06];
const oct = (r,x=tx,y=ty)=>circle([x,y],r,8,Math.PI/8);
const spireNap = 29.63;
parts.push(taper(towerFoot,towerLower,groundNap,10.36),
  taper(towerLower,towerMid,10.19,10.98),
  prism(towerMid,nap(10.88),nap(15.91)),
  ledge(towerMid,rect(-11.74,-2.22,-7.93,2.10),15.54,15.87,16.02),
  taper(towerMid,towerUpper,15.92,16.32),
  prism(towerUpper,nap(16.15),nap(20.20)),
  ledge(towerUpper,cap,19.73,20.23,20.56),
  taper(cap,oct(1.69),20.54,22.17),
  taper(oct(1.664),oct(.080,-9.62,-.13),22.12,spireNap));

// De vier vergroeide spitsdakkapellen behouden hun profiel op printschaal.
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const section=(distance,half)=>[[.12,-half],[distance,-half],[distance,half],[.12,half]]
    .map(([u,v])=>[tx+nx*u-ny*v,ty+ny*u+nx*v]);
  parts.push(hull([...ring3(section(.82,.34),nap(24.47)),
    ...ring3(section(1.17,.35),nap(25.24)),...ring3(section(1.15,.29),nap(25.98)),
    [tx+.96*nx,ty+.96*ny,nap(27.30)]]));
}

// Staande lisenen tussen de rondboogvensters en doorlopende daklijsten.
function strip([x,y],[nx,ny],w,d,h) {
  const line=(t,half)=>[x+nx*t-ny*half,y+ny*t+nx*half];
  const low=[line(-.35,-w/2),line(d,-w/2),line(d,w/2),line(-.35,w/2)];
  const high=[line(-.33,-w/2),line(d-.075,-w/2),line(d-.075,w/2),line(-.33,w/2)];
  return taper(low,high,groundNap,h);
}
for (const [edge,side] of [[6.24,1],[-6.34,-1]]) {
  for (const [x,w,h] of [[-8.06,.53,8.64],[-3.43,.57,8.84],[1.73,.54,8.89],[7.09,.55,8.85]]) {
    parts.push(strip([x,edge],[0,side],w,.22,h));
  }
  const ridgeY = edge+(side<0?-.04:.04);
  const low=side>0?rect(-8.04,edge-.33,8.50,edge-.17):rect(-8.05,edge+.08,8.53,edge+.28);
  const high=rect(-8.04,ridgeY-.19,8.51,ridgeY+.19);
  parts.push(ledge(low,high,8.30,8.98,9.13));
}
for(const [x,y,nx,ny,w,d,top] of [
  [8.87,6.08,.72,.69,.52,.24,8.84],[8.92,-6.25,.72,-.69,.55,.24,8.82],
  [10.93,4.04,.89,.45,.61,.22,8.72],[10.98,-4.22,.90,-.43,.61,.22,8.65],
  [10.97,-1.47,1,0,.50,.23,8.64],[10.965,1.44,1,0,.50,.24,8.65],
  [-11.78,-1.86,-1,0,.49,.21,10.22],[-11.81,1.71,-1,0,.48,.21,10.28],
]) parts.push(strip([x,y],[nx,ny],w,d,top));

// Gestileerde bakstenen schoorsteen op de zuidelijke kap, en twee dorpels.
parts.push(prism(rect(1.38,-2.52,2.38,-1.60),nap(12.99),nap(15.43)),
  ledge(rect(1.38,-2.52,2.38,-1.60),rect(1.31,-2.59,2.45,-1.53),15.21,15.42,15.61),
  taper(rect(10.83,-1.03,11.87,1.07),rect(10.83,-.93,11.53,.97),groundNap,2.43),
  taper(rect(-11.29,-4.34,-10.39,-2.91),rect(-11.04,-4.27,-10.39,-2.98),groundNap,2.39)
);

function arch(width,foot,head,rise) {
  const h=width/2;
  const outline=[[-h,foot],[h,foot]];
  for(let i=0;i<=12;i++) {
    const a=Math.PI*i/12;
    outline.push([h*Math.cos(a),head-rise*(1-Math.sin(a))]);
  }
  return outline;
}
const pane=(w,lo,hi)=>[[-w/2,lo],[w/2,lo],[w/2,hi],[-w/2,hi]];
function recess([x,y],[nx,ny],profile,depth=0.36) {
  const foot=Math.min(...profile.map(p=>p[1]));
  const rim=(d,drop)=>profile.map(([u,z])=>[
    x+nx*d-ny*u,y+ny*d+nx*u,nap(z<=foot+0.02?z:Math.max(foot,z-drop)),
  ]);
  return hull([...rim(.61,-.87),...rim(-depth,1.57*depth)]);
}
const windows=[];
for(const [y,side] of [[6.25,1],[-6.36,-1]]) {
  for (const x of [-5.69,-.74,4.44]) {
    windows.push(recess([x,y],[0,side],arch(2.42,4.20,7.93,1.22),.34));
    for (const dx of [-.49,.49]) {
      windows.push(recess([x+dx,y],[0,side],arch(.88,4.27,7.32,.42),.50));
    }
  }
}
windows.push(recess([10.98,.02],[1,0],arch(1.74,5.77,8.21,.86),.40),
  recess([10.98,-.40],[1,0],arch(.72,5.85,7.56,.36),.49),
  recess([10.98,.43],[1,0],arch(.72,5.85,7.56,.36),.49),
  recess([10.98,.02],[1,0],arch(1.42,2.36,5.27,.36),.45),
  recess([-10.52,-3.62],[-1,0],arch(1.34,2.29,5.21,.38),.44),
  recess([-10.68,3.32],[-1,0],arch(1.35,2.32,5.76,.39),.43),
  recess([-11.85,-.045],[-1,0],arch(2.05,5.62,9.68,1.00),.37),
  recess([9.88,5.08],[.70,.714],circle([0,7.94],.20,16),.20),
  recess([9.90,-5.27],[.70,-.714],circle([0,7.91],.20,16),.20));

for(const [x,y,nx,ny] of [[-11.60,ty,-1,0],[-8.04,ty,1,0],[tx,-2.08,0,-1],[tx,1.98,0,1]]) {
  windows.push(recess([x,y],[nx,ny],pane(2.80,16.23,19.80),.16),
    recess([x,y],[nx,ny],circle([0,18.79],.64,28),.41),
    recess([x,y],[nx,ny],arch(2.42,11.06,15.32,1.04),.26));
  for (const u of [-.89,0,.89]) {
    windows.push(recess([x-ny*u,y+nx*u],[nx,ny],arch(.68,16.06,17.63,.37),.42));
  }
  for(const u of [-.62,0,.62]) {
    windows.push(recess([x-ny*u,y+nx*u],[nx,ny],arch(.50,11.32,14.74,.34),.44));
  }
}

const church=union(parts).subtract(union(windows));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Controle gesloten bouwvolume: '+JSON.stringify(
    church.decompose().map(part=>[part.genus(),part.volume(),part.boundingBox()])));
}
const slopes=downFaces(church,base);
if(slopes.length) throw new Error('Neerwaartse vlakken: '+JSON.stringify(slopes));

await writeLandmark({
  slug,base,nodes:[['building:hervormde-kerk',church]],
  catalog:{
    name:'Hervormde Kerk (Marken)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-15,0],[-15,-4],[-14,-7],[-10,-8],[-5,-8],[0,-8],[5,-8],
      [10,-8],[14,-7],[14,-3],[14,1],[8,7],[7,8],[3,8],[0,9],[-10,7],[-15,4]],
    replacesBuildings:['NL.IMBAG.Pand.0852100000005093'],
    description:'Driebeukige pseudobasiliek op de Kerkbuurt met driezijdig koor, twee zijportalen en bakstenen westtoren.',
    realWorld:{referenceGroundMetresAboveNap:groundNap,estimatedSpireMetresAboveNap:spireNap},
    sources:[
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000005093',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/28205',
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/28205',
      'https://www.markernieuws.com/2024/images/18830_Kerkenvisie_Waterland.pdf#page=71',
      'https://www.mesmarken.nl/images-Marken/Nederlands_Hervormde_Kerk.htm',
      'https://commons.wikimedia.org/wiki/Category:Grote_kerk_(Marken)',
    ],
  },
});
