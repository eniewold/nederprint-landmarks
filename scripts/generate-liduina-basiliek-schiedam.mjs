import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'liduina-basiliek-schiedam';
const origin = [87426,437055];
const angle = 5.35*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.89;
const base = -.72;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => rect(x0,y0,x1,y1);

function roof(outline,planes) {
  return planes.reduce((mesh,[a,b,h])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(h)/d);
  },prism(outline,base,z(65)));
}

function loft(stations) {
  return union(stations.slice(1).map(([top,upper],i)=>{
    const [bottom,lower]=stations[i];
    return hull([...ring3(lower,z(bottom)),...ring3(upper,z(top))]);
  }));
}

function polygon(x,y,r,n=8,rotation=Math.PI/8) {
  return Array.from({length:n},(_,i)=>{
    const a=rotation+i*2*Math.PI/n;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}

// De bovenlichten van schip en vijfzijdig koor staan boven de lagere zijbeuken.
const mainPlanes=[[-.014,1.19,15.11],[.011,-1.198,28.96]];
const nave=roof([[-25.51,1.66],[-23.34,.62],[-1.71,1.01],[3.77,1.00],
  [3.71,11.02],[-23.58,10.67],[-23.61,9.49],[-25.49,8.52]],mainPlanes);
const choir=roof([[3.57,1.06],[17.04,1.40],[18.88,1.44],[20.97,2.18],
  [22.96,4.52],[23.16,7.48],[21.38,9.79],[18.78,10.76],[7.81,11.06],[3.56,11.10]],
  [...mainPlanes,[-1.02,.681,36.77],[-.936,-.771,43.908],[-1.163,-.035,44.035]]);
const southAisle=roof([[-23.62,-3.02],[-23.91,-3.62],[-20.87,-3.65],[-1.70,-3.44],
  [-1.67,1.54],[-23.35,1.10]],[[ -.010,.687,9.894]]);
const northAisle=roof([[-23.72,10.55],[-1.88,10.75],[-1.86,15.25],[-19.8,15.08],
  [-20.36,16.06],[-23.33,15.48],[-23.71,11.68]],[[.006,-.658,17.425]]);
const transept=roof([[-1.73,-8.25],[7.99,-8.23],[7.91,8.35],[7.72,16.67],
  [7.28,21.39],[1.45,20.94],[-1.86,20.92],[-1.94,10.81]],
  [[1.222,.014,18.156],[-1.18,-.014,25.636]]);
const southChapel=roof([[7.73,-7.12],[19.71,-7.19],[20.59,-6.27],[20.48,-4.01],
  [18.68,-2.62],[17.07,-2.78],[17.10,1.59],[7.76,1.59]],[[.002,.686,9.84]]);
const southApse=roof([[7.74,-7.12],[19.54,-7.32],[20.56,-6.25],[20.52,-4.08],
  [19.10,-3.04],[7.77,-2.94]],[
  [-.009,1.543,19.112],[-.007,-1.284,3.799],[-1.184,.038,31.789],
]);
const northChapel=roof([[7.65,10.82],[17.00,10.73],[16.92,14.95],[18.16,14.98],
  [20.24,16.35],[20.03,18.57],[18.36,20.28],[18.01,19.55],[11.27,19.50],
  [11.26,21.39],[7.57,21.42]],[[.012,-.698,17.889]]);
const northApse=roof([[7.76,14.79],[18.15,14.88],[20.25,16.35],[20.03,18.57],
  [18.37,20.32],[17.98,19.56],[11.26,19.51],[11.25,21.38],[7.57,21.39]],[
  [-.009,1.29,-11.542],[0,-1.216,31.518],[-1.149,-.171,33.551],
]);
const northPorch=roof([[7.28,21.24],[11.22,21.29],[11.21,24.97],[7.27,24.97]],
  [[.008,-1.054,28.847],[.996,.008,-5.004],[-1.038,-.059,15.758],[-.02,1.022,-18.697]]);
const baptistry=roof([[-23.88,11.59],[-22.59,12.25],[-20.40,13.43],[-20.20,15.65],
  [-21.82,16.75],[-23.88,16.76],[-25.41,15.63],[-25.47,13.53]],[
  [1.542,-.088,47.623],[-1.206,-.981,-2.003],[.207,-1.608,39.129],
  [1.215,1.151,23.027],[-1.534,1.071,-38.078],
]);

// Zuidelijke sacristie, inspringende verbinding en pastorie onder afzonderlijke kappen.
const vestry=roof([[7.00,-13.21],[16.87,-13.17],[21.82,-13.14],[21.77,-8.30],
  [19.70,-8.30],[19.40,-7.69],[18.73,-6.94],[7.15,-7.14]],
  [[-.015,1.122,24.445],[.009,-1.097,.431]]);
const link=roof([[-1.56,-9.47],[2.12,-9.38],[2.34,-9.03],[7.10,-9.28],
  [7.17,-13.24],[3.99,-13.34],[4.13,-17.61],[3.34,-17.67],[3.02,-18.58],
  [6.91,-18.59],[9.28,-17.58],[11.25,-13.15],[7.32,-8.09],[-1.62,-8.12]],
  [[.004,1.09,12.926],[0,0,4.31]]);
const rectory=roof([[4.27,-20.56],[4.40,-26.21],[16.66,-26.06],[17.85,-26.04],[20.49,-25.90],
  [20.11,-19.62],[18.37,-19.66],[18.42,-20.44],[11.83,-20.45],
  [11.84,-17.26],[16.91,-17.31],[16.90,-13.12],[10.78,-13.17],
  [9.07,-13.42],[8.46,-17.64],[7.80,-17.79],[7.92,-20.08],[4.43,-20.12]],[[0,0,8.13]]);
const rectoryMain=roof([[4.40,-26.21],[16.68,-26.07],[16.69,-26.70],[17.84,-26.69],
  [17.83,-26.06],[20.47,-25.90],[20.07,-19.73],[18.41,-19.70],[18.45,-20.40],
  [11.75,-20.43],[11.30,-18.93],[7.76,-19.55],[4.31,-20.32]],
  [[-.017,1.174,39.725],[.018,-1.259,-17.325],[.803,.027,5.84]]);
const rectoryBack=roof([[7.72,-23.16],[12.02,-23.23],[11.77,-19.92],[11.33,-17.41],
  [16.91,-17.32],[16.89,-13.15],[8.98,-13.27],[8.63,-17.11],[7.84,-17.68],[8.28,-19.79]],
  [[.023,-.006,11.541],[.004,-.91,-3.352],[.803,.027,5.84]]);
const rectoryCross=roof([[11.59,-20.65],[18.48,-20.70],[18.41,-17.47],[16.78,-17.41],
  [16.84,-13.38],[10.78,-13.43]],[[.004,-.91,-3.352],[.016,1.00,29.163]]);
const rectoryEast=roof([[19.32,-19.00],[20.02,-25.96],[24.36,-25.72],[24.36,-24.94],
  [25.39,-24.72],[26.17,-23.91],[26.16,-21.95],[25.13,-20.91],[24.53,-20.90],
  [24.51,-18.48],[19.36,-18.50],[19.34,-17.38],[16.74,-17.38],[16.74,-18.87]],
  [[0,0,4.40]]);
const stairTower=loft([
  [base+groundNap,[[2.88,-17.80],[4.04,-17.76],[4.12,-17.39],[4.04,-13.35],[7.34,-13.27],
    [8.14,-17.73],[7.35,-18.40],[5.89,-18.64],[5.87,-20.48],[2.89,-20.45]]],
  [12.69,box(3.65,7.98,-18.15,-13.47)],
  [13.14,box(4.01,8.06,-17.88,-13.47)],
  [16.25,box(5.83,6.99,-16.93,-13.68)],
  [17.37,[[6.36,-16.7],[6.36,-13.71]]],
]);

// De achtzijdige spits rust op een vierkante klokkenverdieping met frontalen en pinakels.
const tx=-22.475,ty=5.43;
const square=(hx,hy)=>box(tx-hx,tx+hx,ty-hy,ty+hy);
const tower=loft([
  [base+groundNap,[[-26.07,2.53],[-19.11,2.50],[-19.17,8.69],[-26.07,8.72]]],
  [15.76,square(3.48,3.18)],[17.3,square(3.30,3.14)],[27.58,square(3.16,3.08)],
  [28.11,square(3.25,3.13)],[31.15,square(3.12,3.03)],[32.10,square(3.09,2.99)],
]);
const tipNap=60.46;
const spire=loft([
  [31.59,polygon(tx,ty,3.22)],[35.55,polygon(tx,ty,2.67)],
  [44.2,polygon(tx-.017,ty-.017,1.67)],[49.52,polygon(tx+.005,ty-.013,1.04)],
  [56.72,polygon(tx+.024,ty+.035,.44)],[58.95,polygon(tx+.057,ty+.191,.24)],
  [tipNap,[[-22.301,5.855]]],
]);
const towerGables=[
  roof(box(-25.73,-22.53,3.47,7.35),[[0,1.80,24.67],[0,-1.80,44.22],[2.3,0,95.18]]),
  roof(box(-22.60,-19.09,3.45,7.33),[[0,1.75,24.95],[0,-1.75,44.06],[-2.2,0,-12.58]]),
  roof(box(-24.47,-20.51,2.32,5.44),[[1.76,0,74.14],[-1.76,0,-4.94],[0,2.5,29.1]]),
  roof(box(-24.46,-20.54,5.42,8.66),[[1.73,0,73.46],[-1.73,0,-4.28],[0,-2.5,56.82]]),
];
const pinnacles=[[-25.29,2.64],[-25.34,8.07],[-19.69,2.62],[-19.74,8.12]].map(([x,y])=>loft([
  [20.20,polygon(x*.94+tx*.06,y*.89+ty*.11,.25)],[24.80,polygon(x,y,.76)],[32.20,polygon(x,y,.715)],
  [32.86,polygon(x,y,.685)],[34.68,polygon(x,y,.405)],[36.18,[[x,y]]],
]));
const westernPiers=[[-25.98,2.58],[-26.05,8.68]].map(([x,y])=>loft([
  [base+groundNap,box(x-.96,x+.96,y-.98,y+.98)],[16.18,box(x-.95,x+.95,y-.97,y+.97)],
  [18.19,box(x-.55,x+.91,y-.70,y+.71)],[22.08,box(x-.37,x+.89,y-.56,y+.57)],
  [24.46,box(x+.19,x+.89,y-.47,y+.47)],
]));
const riderX=2.98,riderY=5.80;
const riderRing=r=>polygon(riderX,riderY,r);
const roofRider=loft([
  [19.46,riderRing(1.05)],[23.66,riderRing(1.02)],[24.15,riderRing(1.20)],
  [25.54,riderRing(.71)],[26.51,riderRing(.68)],[26.92,riderRing(.74)],
  [29.70,riderRing(.32)],[32.06,[[riderX+.02,riderY-.02]]],
]);

// Elke luchtboog volgt de schuine draaglijn op een doorlopende, steunvrije rib.
function buttress(x,y,ny,width,reach,top,withRib) {
  const section=(w,lo,hi)=>[[x-w/2,y+ny*lo],[x+w/2,y+ny*lo],
    [x+w/2,y+ny*hi],[x-w/2,y+ny*hi]];
  const pier=loft([
    [base+groundNap,section(width,-.48,reach)],[top-1.42,section(width,-.49,reach)],
    [top-.57,section(width*.88,-.54,reach*.80)],[top,section(width*.80,-.61,reach*.25)],
  ]);
  if(!withRib) return pier;
  const rib=hull([...ring3(section(width*.72,-.77,.04),z(top-.48)),
    ...ring3(section(width*.71,-5.02,.04),z(6.7)),
    ...ring3(section(width*.67,-5.02,-4.41),z(top+5.25)),
    ...ring3(section(width*.67,-5.02,-4.40),z(top+3.99)),
    ...ring3(section(width*.74,-.70,.07),z(top-1.40))]);
  return union([pier,rib]);
}
const piers=[
  ...[-19.99,-15.49,-10.85,-6.33].map(x=>buttress(x,15.12,1,.71,.99,10.60,true)),
  ...[-19.99,-10.79,-6.13].map(x=>buttress(x,-3.62,-1,.71,1.00,10.58,true)),
  buttress(-22.94,-3.65,-1,.69,.79,9.85,false),
  buttress(18.56,10.52,1,.73,1.05,15.75,false),
  buttress(21.54,9.53,1,.65,1.00,15.85,false),
  buttress(23.14,7.65,1,.67,.67,15.86,false),
  buttress(23.15,4.92,-1,.68,.57,15.68,false),
  buttress(21.50,2.49,-1,.68,.83,15.62,false),
  buttress(18.67,1.57,-1,.65,.90,15.48,false),
  buttress(16.19,19.48,1,.89,1.19,7.44,false),
];

function recess([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const w=width/2;
  const profile=[[-w,sill],[w,sill],[w,spring],[.72*w,spring+.58*rise],[.36*w,spring+.89*rise],
    [0,spring+rise],[-.36*w,spring+.89*rise],[-.72*w,spring+.58*rise],[-w,spring]];
  const surface=(off,raise)=>profile.map(([along,h])=>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>=spring?raise:0))]);
  return hull([...surface(-depth,0),...surface(.35,depth+.53)]);
}
const cuts=[
  recess([12.53,-26.12],[0,-1],1.49,.18,2.77,.65,.49),
  ...[6.1,9.26,12.41,15.58,18.75].flatMap(x=>[3.1,6.1].map(sill=>
    recess([x,-26.22+.012*(x-4.4)],[0,-1],1.23,sill,sill+1.05,.31,.38))),
  recess([-26.05,5.42],[-1,0],2.65,.21,4.47,1.52,.62),
  recess([-25.94,5.42],[-1,0],3.05,8.83,12.44,1.64,.52),
  recess([-25.69,5.42],[-1,0],2.48,24.12,27.17,.82,.39),
  recess([-25.59,5.42],[-1,0],2.31,28.66,30.23,.73,.37),
  recess([2.70,21.08],[0,1],3.02,4.6,13.5,2.69,.55),
  recess([2.68,-8.22],[0,-1],3.08,4.6,13.5,2.61,.64),
  recess([23.12,6.04],[1,0],1.28,8.06,13.78,1.04,.45),
  ...[-17.63,-13.22,-8.57,-4.16].flatMap(x=>[
    recess([x,15.13],[0,1],1.58,2.35,6.18,1.05,.43),
    recess([x,-3.64],[0,-1],1.59,2.38,6.24,1.04,.43),
    recess([x,10.76],[0,1],1.51,11.16,14.40,.77,.31),
    recess([x,.92],[0,-1],1.51,11.12,14.39,.77,.29),
  ]),
];
// De aansluitvlakken vallen binnen de bouwdelen en sluiten smalle naden langs de contouren.
const joints=[
  roof([[7.35,-17.50],[8.93,-17.51],[9.10,-13.27],[7.28,-13.27]],[[0,0,4.0]]),
  roof(box(-24.13,-19.02,1.48,2.78),[[0,0,15.72]]),
  roof(box(7.28,7.94,14.81,21.35),[[0,0,8.66]]),
  roof([[-22.04,12.76],[-20.21,12.65],[-20.08,14.86],[-21.16,14.67]],
    [[0,-.42,15.55],[1.05,0,33.30]]),
  roof(box(11.62,18.48,-20.71,-20.39),[[0,.40,18.15]]),
  roof(box(18.36,19.53,-19.76,-18.88),[[0,0,7.72]]),
  roof(box(6.32,7.98,-19.94,-18.07),[[0,0,8.48]]),
  roof(box(7.93,16.49,-7.16,-6.95),[[-.009,1.543,19.112]]),
];
const pieces=[nave,choir,southAisle,northAisle,transept,southChapel,southApse,northChapel,
  northApse,northPorch,baptistry,vestry,link,rectory,rectoryMain,rectoryBack,rectoryCross,rectoryEast,
  stairTower,tower,spire,...towerGables,...pinnacles,...westernPiers,roofRider,...piers,...joints];
const building=union(pieces).subtract(union(cuts)).simplify(.00023);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Liduina Basiliek (Schiedam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-28.46,1.44],[-28.54,4.65],[-28.52,7.71],[-27.80,10.45],[-27.30,13.57],
    [-26.44,16.70],[-23.82,19.01],[-20.24,18.30],[-16.81,18.10],[-13.43,18.11],
    [-9.95,18.20],[-6.50,18.24],[-3.63,21.45],[-.92,23.23],[2.85,23.48],
    [5.94,23.54],[7.47,26.24],[10.86,26.25],[13.46,22.72],[16.56,22.95],[20.01,21.70],
    [22.29,19.35],[22.36,15.86],[20.79,12.84],[23.71,11.24],[25.30,8.34],[25.18,4.74],
    [23.68,1.32],[21.86,-1.54],[22.73,-5.26],[23.40,-8.80],[23.54,-12.12],[23.84,-15.69],
    [26.65,-17.56],[27.80,-20.85],[27.79,-24.43],[26.33,-27.10],[22.70,-27.48],[19.32,-28.04],
    [15.88,-28.64],[12.55,-28.02],[8.83,-28.04],[5.21,-28.02],[2.63,-26.34],[1.46,-22.68],
    [1.22,-19.26],[2.07,-16.01],[2.27,-12.68],[-1.91,-11.31],[-5.37,-7.13],[-9.14,-6.81],
    [-12.64,-6.66],[-16.00,-6.79],[-19.30,-6.68],[-22.78,-6.52],[-25.72,-4.36],[-27.13,-1.22]],
  replacesBuildings:['NL.IMBAG.Pand.0606100000014388'],
  description:'Neogotische kruisbasiliek met westtoren, vieringruiter, vijfzijdig koor, luchtbogen, doopkapel en aangebouwde pastorie.',
  realWorld:{address:'Singel 104–106, Schiedam',builtYears:'1878–1881',architect:'E.J. Margry',
    rijksmonument:33276,groundNapM:groundNap,bagFootprintM2:1402.7,naveRidgeNapM:22.10,
    highestAHN5NapM:60.458,highestAHN4NapM:59.061,spireApexNapM:tipNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/33276',
    'https://www.liduinabasiliek.nl/gebouw','https://goedeherderparochie.nl/parochie/gemeenschappen/liduina-basiliek/',
    'https://commons.wikimedia.org/wiki/Category:Singelkerk_(Schiedam)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000014388',
    'https://www.ahn.nl/ahn-viewer'],
}});
