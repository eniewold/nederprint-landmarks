import { circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'petrus-en-pauluskerk-cothen';
const origin = [149695,445608];
const angle = 9.24 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.48;
const base = -.72;
const floor = groundNap + base;
const z = nap=>nap-groundNap;
const rect = (x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections=>hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(51)));
}

const navePlanes = [[-.001,-1.325,32.903],[.001,1.329,11.986]];
const nave = roofed([[-12.42,3.47],[16.65,3.53],[16.67,12.31],
  [-12.38,12.34]],navePlanes);
const choir = roofed([[15.22,3.62],[16.55,3.64],[16.75,5.51],[18.82,6.51],
  [18.91,6.80],[19.03,9.49],[18.73,9.90],[16.73,11.75],[16.19,12.00],[15.25,12.18]],[
  ...navePlanes,[-1.296,-.918,49.751],[-1.248,.987,34.065],[-1.31,.014,42.23],
]);
const north = roofed([[-15.98,13.54],[-16.80,12.18],[-13.20,11.91],
  [7.28,12.05],[7.10,15.85],[.89,15.90],[-6.58,15.95],[-14.16,15.80],
  [-14.77,15.54]],[[.001,-.484,20.939]]);
const south = roofed([[-12.27,.15],[-1.34,.12],[2.98,.16],[7.23,.17],[7.10,-1.72],
  [8.44,-1.77],[8.46,3.82],[-12.28,3.75]],[[.002,.514,13.220]]);

const northWing = roofed([[7.08,11.99],[14.09,11.83],[13.74,12.22],
  [13.81,17.42],[13.40,17.88],[7.62,17.85],[7.16,17.61]],[
  [1.321,.009,3.785],[-1.298,.003,30.895],
]);
const southWing = roofed([[6.65,-2.47],[7.09,-2.75],[7.65,-1.98],[10.67,-2.18],
  [14.43,-2.20],[14.58,3.85],[7.12,3.85]],[
  [1.314,-.007,3.931],[-1.299,.007,30.947],
]);
const southWingGable = roofed(rect(7.21,-2.27,14.55,-1.81),[
  [1.314,-.007,4.016],[-1.299,.007,31.032],
]);
const northWingGable = roofed(rect(7.56,17.48,13.54,18.05),[
  [1.321,.009,3.870],[-1.298,.003,30.980],
]);

// Enkele aanbouwen aan het koor en de doorlopende bouwdelen tot de pastorie.
const eastRoom = roofed([[16.64,.97],[21.17,.99],[21.15,6.03],
  [19.25,6.01],[19.26,6.35],[17.31,6.53],[16.61,4.31]],[[.008,.008,7.806]]);
const eastLink = roofed([[13.67,-2.28],[17.30,-2.24],[16.72,-1.88],[16.72,1.34],
  [17.17,6.25],[15.68,6.46],[13.69,3.77]],[[-.022,-.001,9.236]]);
const eastOutbuilding = roofed([[7.94,-7.48],[17.27,-7.44],[17.25,-2.48],
  [16.70,-2.47],[16.73,-2.10],[7.90,-2.02]],[
  [-.001,-1.318,6.585],[.003,1.332,20.070],
]);
const parishHouse = roofed([[-22.25,-17.79],[-11.77,-17.72],[-11.80,-9.12],
  [-11.79,-3.61],[-15.57,-3.62],[-22.25,-3.66]],[
  [1.201,.004,41.72],[-1.177,-.011,-1.76],[-.014,1.698,44.50],
  [.008,-1.685,19.37],
]);
const parishGable = roofed([[-19.47,-17.61],[-11.79,-17.53],[-11.78,-11.03],
  [-18.16,-11.03]],[
  [-.014,1.698,44.53],[.009,-1.79,-6.11],[-1.168,-.010,.553],
]);
const corridor = roofed([[-15.60,-5.22],[-10.56,-5.22],[-10.42,4.56],
  [-15.65,4.56]],[[1.244,0,30.650],[-1.236,.003,-2.961]]);
const linkA = roofed([[-11.79,-9.11],[-3.40,-9.07],[-3.41,-3.40],
  [-11.77,-3.43]],[[-.014,.004,9.761]]);
const linkB = roofed([[-3.69,-9.08],[-3.41,-8.25],[0,-8.22],[-.01,-3.47],
  [-1.77,-3.47],[-1.79,-.91],[-1.20,-.93],[-1.20,.20],[-6.19,.25],[-6.18,-3.57]],[
  [-.02,.001,8.925],
]);
const linkC = roofed(rect(-11.56,-3.68,-5.95,.28),[[-.02,.001,8.927]]);
const sideEntry = roofed([[-17.13,11.10],[-12.24,11.09],[-12.21,14.31],
  [-14.74,15.55],[-15.97,13.59],[-16.65,13.53],[-17.11,12.90]],[[.329,-.219,21.612]]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function strip(f,u0,u1,d0,d1) {
  return [f(u0,d0),f(u1,d0),f(u1,d1),f(u0,d1)];
}
function buttress(f,width,reach,shoulder,head) {
  const section=(half,r)=>strip(f,-half,half,-.26,r);
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.47,reach*.48),shoulder+.49],
    [section(width*.47,reach*.48),head],
  ]);
}
const northButtresses = [-11.23,-6.50,-1.65,3.19].map(x=>
  buttress(face(x,15.86,0,1),.92,1.06,9.04,13.01));
const choirButtresses = [
  [16.47,11.88,.60,.80],[18.84,9.74,.94,.34],[13.80,17.58,.50,.87],
  [7.13,17.62,-.52,.85],[7.22,-1.93,-.62,-.79],
].map(([x,y,nx,ny])=>buttress(face(x,y,nx,ny),.93,.89,11.63,16.10));

const tc = [-14.99,7.87];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = half=>circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);
const baseTower = loft([
  [rect(-18.21,4.47,-11.63,11.21),floor],
  [rect(-18.21,4.47,-11.63,11.21),17.81],
  [towerRect(3.24,3.31),18.21],
]);
const belt = loft([
  [towerRect(3.23,3.30),17.87],[towerRect(3.34,3.42),18.14],
  [towerRect(3.34,3.42),18.35],
]);
const belfry = loft([[towerRect(3.20,3.26),18.20],[towerRect(3.18,3.22),29.92]]);
const cornice = loft([
  [towerRect(3.17,3.21),29.38],[towerRect(3.32,3.37),29.69],
  [towerRect(3.32,3.37),30.16],
]);
const spireTip = 49.02;
// De overgang van de vierkante klokverdieping loopt op in de achtkante spits.
const spireFoot = loft([[towerRect(3.29,3.34),30.04],[towerOct(2.42),32.52]]);
const spire = loft([[towerOct(2.40),32.46],[towerOct(1.43),38.68],
  [towerOct(.52),44.71],[towerOct(.30),47.14],[[tc],spireTip]]);

function recess(f,u,profile,depth,extent=.56) {
  return hull([-depth,extent].flatMap(d=>
    profile.map(([du,nap])=>[...f(u+du,d),z(nap+1.23*d)])));
}
function window(f,u,width,sill,head,depth) {
  const w=width/2;
  return recess(f,u,[[-w,sill],[w,sill],[w,head],[-w,head]],depth);
}
function lancet(f,u,width,sill,spring,head,depth) {
  const w=width/2,r=head-spring;
  return recess(f,u,[[-w,sill],[w,sill],[w,spring],[.69*w,spring+.59*r],
    [0,head],[-.69*w,spring+.59*r],[-w,spring]],depth);
}
const towerFront = face(-18.21,7.87,-1,0);
const towers = [
  towerFront,face(-11.81,7.87,1,0),face(-14.99,4.61,0,-1),face(-14.99,11.13,0,1),
];
const towerDetails = [
  lancet(towerFront,0,1.85,5.66,8.10,9.38,.40),
  lancet(towerFront,0,2.06,10.64,14.84,17.20,.40),
  ...towers.flatMap(f=>[-1.50,1.50].map(u=>lancet(f,u,1.19,23.41,26.35,27.56,.36))),
  ...towers.map(f=>window(f,0,.92,20.45,22.03,.22)),
];
const southAisleFace = face(-2.11,.15,0,-1);
const northAisleFace = face(-2.10,15.88,0,1);
const aisleDetails = [
  ...[-6.14,-1.47,3.24,7.95].map(u=>lancet(southAisleFace,u,1.61,6.66,10.22,12.31,.27)),
  ...[-6.66,-1.93,2.89,7.62].map(u=>lancet(northAisleFace,u,1.69,6.68,10.32,12.53,.32)),
  ...[-8.23,-3.40,1.45,6.26].map(u=>lancet(face(-2.95,12.34,0,1),u,1.19,14.22,15.60,16.60,.31)),
];
const transeptDetail = [
  lancet(face(10.31,18.05,0,1),0,2.56,8.01,12.64,15.24,.39),
  lancet(face(10.36,-2.27,0,-1),0,2.60,7.98,12.56,15.16,.41),
];
const choirDetails = [
  [18.98,8.16,1,0],[17.91,10.81,.68,.73],[17.89,6.07,.55,-.84],
].map(([x,y,nx,ny])=>lancet(face(x,y,nx,ny),0,1.45,10.02,15.15,17.32,.36));
const houseDetails = [
  ...[-4.8,-1.62,1.55,4.78].flatMap(u=>[8.32,11.86].map(h=>
    window(face(-22.25,-10.65,-1,0),u,1.14,h,h+1.72,.24))),
  ...[-2.63,0,2.61].flatMap(u=>[8.28,11.90].map(h=>
    window(face(-17.05,-17.78,0,-1),u,1.16,h,h+1.71,.23))),
];
const whole = union([nave,choir,north,south,northWing,southWing,northWingGable,southWingGable,
  eastRoom,eastLink,eastOutbuilding,parishHouse,parishGable,corridor,linkA,linkB,linkC,sideEntry,
  ...northButtresses,...choirButtresses,baseTower,belt,belfry,cornice,spireFoot,spire]);
const landmark = whole.subtract(union([...towerDetails,...aisleDetails,...transeptDetail,...choirDetails,...houseDetails]));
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
    name:'Petrus en Pauluskerk (Cothen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-23.89,-16.51],[-24.05,-13.14],[-24.03,-9.81],[-24.05,-6.43],
      [-23.88,-3.00],[-22.12,-.29],[-20.37,2.73],[-20.03,6.35],[-20.02,9.92],
      [-19.49,13.18],[-17.11,15.41],[-14.57,18.31],[-11.02,18.61],[-7.72,18.50],
      [-4.47,18.47],[-1.21,18.57],[2.13,18.49],[5.16,19.19],[8.49,19.56],
      [11.77,19.59],[15.19,19.54],[15.57,16.31],[15.47,13.08],[18.51,12.09],
      [20.77,10.02],[21.14,7.22],[22.87,4.53],[22.74,.91],[18.87,-1.06],
      [18.89,-4.28],[18.89,-8.08],[15.46,-8.91],[11.81,-8.98],[8.54,-8.94],
      [5.87,-6.02],[2.00,-6.83],[.33,-10.04],[-3.11,-10.74],[-6.59,-10.79],
      [-9.97,-10.74],[-10.25,-14.35],[-10.25,-17.86],[-13.21,-19.19],
      [-16.74,-19.22],[-20.26,-19.27],[-23.41,-19.20]],
    replacesBuildings:['NL.IMBAG.Pand.0352100000002214'],
    description:'Neogotische driebeukige kruiskerk met halfingebouwde westtoren, achtkante spits, vijfzijdig koor en gekoppelde pastorie.',
    realWorld:{
      address:'Kerkweg 7, Cothen',construction:'1905–1906',architect:'Wolter te Riele',
      monumentStatus:'Gemeentelijk monument Wijk bij Duurstede 7 en 8',
      bagFootprintM2:904.28,groundNapM:groundNap,naveRidgeNapM:22.46,
      highestAhn5SpireReturnNapM:50.252,spireTipNapM:spireTip,
    },
    sources:[
      'https://www.wijkbijduurstede.nl/fileadmin/wijk_bij_duurstede/Monumenten/Lijst_gemeentelijke_monumenten_Gemeente_Wijk_bij_Duurstede_2022.pdf',
      'https://www.openmonumentendag.nl/monument/h-h-petrus-en-pauluskerk-3/',
      'https://pj23.nl/kerken/cothen/',
      'https://commons.wikimedia.org/wiki/Category:Sint-Petrus_en_Pauluskerk_(Cothen)',
      'https://www.reliwiki.nl/index.php/Cothen,_Kerkweg_7_-_Petrus_en_Paulus',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0352100000002214',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
