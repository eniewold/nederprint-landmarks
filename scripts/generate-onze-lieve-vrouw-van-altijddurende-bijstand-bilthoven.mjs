import { circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-van-altijddurende-bijstand-bilthoven';
const origin = [143643,460835];
const angle = -66.48 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.87;
const base = -.72;
const floor = groundNap + base;
const z = nap=>nap-groundNap;
const rect = (x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections=>hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(44)));
}
function curvedProfile(points,axis) {
  return points.slice(1).map(([v,h],i)=>{
    const [v0,h0]=points[i];
    const slope=(h-h0)/(v-v0);
    return [axis===0?slope:0,axis===1?slope:0,h-slope*v];
  });
}
const naveProfile = curvedProfile([
  [-4.78,17.90],[-3.63,19.41],[-2.20,20.87],[-.67,22.43],[.19,23.08],
  [1.04,22.37],[2.37,21.18],[3.68,19.78],[4.99,17.95],
],1);
const nave = roofed(rect(-17.51,-4.92,14.58,5.08),naveProfile);
const west = roofed([[-21.34,-4.94],[-16.51,-4.85],[-16.48,5.18],[-21.34,5.15]],
  [[.008,1.013,20.90],[.008,-1.292,21.54]]);
const westGable = roofed(rect(-21.55,-4.63,-20.97,4.96),
  [[.008,1.013,21.07],[.008,-1.292,21.70]]);

const northAisle = roofed([[-16.48,4.67],[-3.07,4.60],[-3.08,9.20],[-8.35,9.49],
  [-8.39,8.77],[-16.47,8.73]],[[.009,-1.948,27.775]]);
const southAisle = roofed([[-17.13,-8.81],[-3.14,-8.50],[-3.14,-4.55],[-17.13,-4.51]],
  [[-.001,1.881,26.80]]);
const southHood = roofed([[-16.51,-9.03],[-14.79,-12.41],[-8.07,-12.42],[-8.04,-10.98],
  [-3.84,-10.97],[-3.85,-8.29],[-16.61,-8.52]],[[.010,.715,16.827]]);
const vestry = roofed([[-14.79,-12.41],[-8.07,-12.42],[-8.02,-8.24],[-16.49,-8.87]],
  [[.001,.025,8.28]]);
const northLow = roofed([[-16.48,6.64],[-8.31,6.70],[-8.34,8.62],[-3.54,8.62],
  [-3.56,11.28],[-8.34,11.29],[-8.41,8.77],[-16.46,8.75]],[[.001,-.075,11.35]]);
const westNorth = roofed(rect(-21.29,4.62,-16.43,9.23),[[.008,-1.14,22.29]]);

// De parabolische dwarskappen lopen door tot de bakstenen topgevels.
const crossProfile = curvedProfile([
  [-4.55,13.50],[-3.03,16.77],[-1.00,19.69],[.55,21.42],[2.60,22.69],
  [4.52,21.34],[6.23,19.73],[8.02,17.26],[9.85,13.70],
],0);
const transept = roofed([[-3.84,-11.27],[8.61,-11.38],[9.16,-7.84],[9.00,7.19],
  [10.33,9.40],[10.67,11.76],[-3.54,11.71],[-3.91,7.96],[-3.92,-7.26]],
  crossProfile);
const northGable = roofed(rect(-3.53,11.38,10.22,11.84),
  crossProfile.map(([a,b,c])=>[a,b,c+.17]));
const southGable = roofed(rect(-3.82,-11.54,8.63,-11.13),
  crossProfile.map(([a,b,c])=>[a,b,c+.15]));
const gableLowNorth = roofed([[.76,11.47],[4.92,11.47],[4.90,13.54],[.76,13.43]],
  [[.002,-.780,21.02]]);
const gableLowSouth = roofed([[.43,-13.48],[5.00,-13.45],[5.00,-11.12],[.43,-11.13]],
  [[.003,.873,20.93]]);

// De viering krijgt een tentdak waarvan de vlakken naar de lantaarn opklimmen.
const crossing = roofed(rect(-4.64,-6.18,9.00,6.24),[
  [1.558,-.018,24.576],[-1.448,.028,32.13],
  [.002,1.578,28.456],[-.016,-1.553,28.79],
]);

const choirRing = [[15.48,-4.65],[17.55,-4.23],[19.20,-2.80],[20.14,-.78],
  [20.14,1.34],[19.26,3.30],[17.50,4.73],[15.46,5.30]];
const choir = roofed([[12.96,-4.80],...choirRing,[12.92,5.14]],[
  [.012,1.382,21.41],[.003,-1.394,22.43],[-1.487,.034,43.53],
  [-1.148,1.004,37.67],[-1.107,-.966,38.44],
]);

// De twee lagere koorbijruimten en de aansluiting richting de pastorie.
const northChapel = roofed([[8.59,8.30],[10.00,5.43],[15.67,5.92],[17.42,6.41],
  [18.51,7.91],[18.47,9.70],[17.38,11.14],[15.71,11.74],[11.68,11.74],
  [11.58,13.27],[8.57,13.24]],[
  [-.044,-1.220,25.44],[-.053,1.186,4.47],[-1.116,.068,31.0],[1.405,.010,.56],
]);
const northChapelNeck = roofed(rect(8.44,4.72,13.44,7.45),[[.010,-1.887,27.19]]);
const southChapel = roofed([[8.61,-14.11],[11.52,-14.96],[17.01,-14.93],
  [17.02,-7.09],[16.12,-7.09],[16.17,-4.53],[13.31,-4.53],[8.61,-7.21]],[
  [-.012,1.183,28.49],[-.009,-1.138,2.60],[-1.103,-.001,29.24],[1.072,.038,2.01],
]);
const southChapelNeck = roofed(rect(8.49,-7.32,13.61,-4.39),[[-.001,1.881,26.72]]);

// Het latere glazen voorportaal wordt als gesloten volume met drie lage topjes weergegeven.
const entry = roofed([[-22.00,-4.01],[-21.96,-4.72],[-21.32,-4.84],
  [-20.18,-4.82],[-20.18,5.07],[-21.97,5.03]],[[0,-.021,9.67]]);
const entryBays = [-3.02,0,3.04].map(y=>
  roofed(rect(-22.07,y-1.42,-20.77,y+1.42),
    [[0,.76,10.19-.76*y],[0,-.76,10.19+.76*y]]));

const tc = [-18.98,-6.78];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const tower = loft([
  [rect(-21.39,-8.87,-16.56,-4.83),floor],
  [rect(-21.39,-8.87,-16.56,-4.83),30.95],
]);
const towerRim = loft([
  [rect(-21.39,-8.87,-16.56,-4.83),30.46],
  [rect(-21.58,-9.07,-16.36,-4.63),30.79],
  [rect(-21.59,-9.09,-16.35,-4.60),31.28],
]);
// Het paddenstoeldak heeft bolle dakvlakken boven de bijna vierkante voet.
const towerTip = 39.60;
const cap = loft([
  [towerRect(2.52,2.14),31.19],[towerRect(2.58,2.22),31.43],[towerRect(2.54,2.19),32.55],
  [towerRect(2.18,1.91),34.45],[towerRect(1.55,1.37),36.30],
  [towerRect(.90,.77),37.87],[towerRect(.46,.39),38.68],[[tc],towerTip],
]);
const lc = [2.54,.12];
const oct = r=>circle(lc,r,8,Math.PI/8);
const lantern = loft([[oct(1.24),25.72],[oct(1.26),29.51],[oct(1.35),29.67]]);
const lanternCap = loft([[oct(1.26),29.56],[oct(1.35),29.75],[oct(1.23),30.30],
  [oct(.66),30.88],[[lc],31.24]]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function recess(f,u,profile,depth,extent=.56) {
  return hull([-depth,extent].flatMap(d=>
    profile.map(([du,nap])=>[...f(u+du,d),z(nap+1.23*d)])));
}
function arch(f,u,width,sill,spring,head,depth) {
  const w=width/2,r=head-spring;
  return recess(f,u,[[-w,sill],[w,sill],[w,spring],[.91*w,spring+.58*r],
    [.57*w,spring+.89*r],[0,head],[-.57*w,spring+.89*r],[-.91*w,spring+.58*r],[-w,spring]],depth);
}
function slot(f,u,width,sill,head,depth) {
  const w=width/2;
  return recess(f,u,[[-w,sill],[w,sill],[w,head],[-w,head]],depth);
}
const gableFaces = [
  face(-21.55,.14,-1,0),face(2.60,-11.54,0,-1),face(2.60,11.84,0,1),
];
const windowFans = gableFaces.flatMap((f,i)=>{
  const sill=i===0?10.44:13.12;
  const h=i===0?16.63:19.36;
  return [-2.64,-1.32,0,1.32,2.64].map((u,j)=>
    arch(f,u,.94,sill,h-.94-.63*Math.abs(2-j),h-.63*Math.abs(2-j),.32));
});
const porchFace=face(-22.07,0,-1,0);
const portal = [-3.02,0,3.04].map(u=>slot(porchFace,u,1.84,6.19,8.74,.26));
const choirWindows = [
  [19.64,-1.79,.93,-.35],[20.14,.28,1,0],[19.66,2.36,.91,.39],
].map(([x,y,nx,ny])=>arch(face(x,y,nx,ny),0,1.13,10.87,14.07,15.11,.29));
const towerFaces = [face(-21.39,-6.84,-1,0),face(-16.56,-6.84,1,0),
  face(-18.98,-8.87,0,-1),face(-18.98,-4.83,0,1)];
const towerCuts = towerFaces.flatMap(f=>[
  ...[-1.16,0,1.16].map(u=>arch(f,u,.95,24.33,26.48+.38*Number(u===0),27.28+.46*Number(u===0),.32)),
  ...[-.72,.72].map(u=>slot(f,u,.45,10.52,22.36,.15)),
  recess(f,0,circle([0,29.2],.80,12),.23),
]);
const lanternFaces = oct(1.26).map((a,i,p)=>{
  const b=p[(i+1)%p.length], dx=b[0]-a[0], dy=b[1]-a[1], l=Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/l,-dx/l);
});
const lanternCuts = lanternFaces.filter((_,i)=>i%2===0).map(f=>slot(f,0,.89,28.65,29.24,.14));

const whole = union([nave,west,westGable,northAisle,southAisle,southHood,vestry,northLow,westNorth,
  transept,northGable,southGable,gableLowNorth,gableLowSouth,crossing,choir,northChapel,
  northChapelNeck,southChapel,southChapelNeck,entry,...entryBays,tower,towerRim,cap,lantern,lanternCap]);
const landmark = whole.subtract(union([...windowFans,...portal,...choirWindows,...towerCuts,...lanternCuts]));
const parts=landmark.decompose();
if(landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:parts.map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(landmark,base);
if(unsupported.length) throw Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Onze Lieve Vrouw van Altijddurende Bijstand (Bilthoven)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-23.70,-7.81],[-23.67,-4.62],[-23.65,-1.41],[-23.62,1.76],
      [-23.56,4.86],[-22.88,8.31],[-20.71,10.64],[-17.28,10.86],[-14.31,10.16],
      [-11.38,10.26],[-9.48,12.67],[-6.59,12.75],[-3.73,13.41],[-.82,14.52],
      [2.86,14.98],[6.55,14.90],[9.32,14.98],[12.68,14.79],[15.43,13.51],
      [18.46,12.77],[19.99,10.53],[20.16,7.81],[19.87,5.71],[21.21,3.48],
      [21.72,.49],[21.71,-2.29],[20.38,-4.84],[18.51,-6.22],[18.44,-9.45],
      [18.49,-12.96],[18.20,-16.62],[7.38,-14.56],[5.25,-15.08],[1.84,-15.10],
      [-1.43,-14.21],[-4.32,-13.93],[-7.14,-14.11],[-10.73,-14.08],[-14.04,-14.11],
      [-17.15,-13.51],[-20.71,-10.71]],
    replacesBuildings:['NL.IMBAG.Pand.0310100000673124'],
    description:'Amsterdamse School-kruiskerk met bolle dakschilden, negenzijdig koor, achtkante vieringlantaarn en asymmetrische toren met paddenstoeldak.',
    realWorld:{
      address:'Gregoriuslaan 8, Bilthoven',construction:'1925–1926',architect:'H. Kroes & Zn.',
      monumentStatus:'Gemeentelijk monument De Bilt',bagFootprintM2:922.63,groundNapM:groundNap,
      naveRidgeNapM:23.08,crossLanternNapM:31.24,highestAhn5ReturnNapM:41.853,
      towerCapNapM:towerTip,
    },
    sources:[
      'https://www.debilt.nl/fileadmin/bestanden/Bouwen_en_wonen/Welstandsnota_2013.pdf',
      'https://historischekringdebilt.nl/onze-lieve-vrouw-van-altijddurende-bijstand/',
      'https://www.olvbilthoven.nl/',
      'https://items.amsterdamse-school.nl/details/objects/281',
      'https://www.dbnl.org/tekst/gron052utre02_01/gron052utre02_01_0005.php',
      'https://www.onlinemuseumdebilt.nl/onze-lieve-vrouwe-van-altijddurende-bijstand/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0310100000673124',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
