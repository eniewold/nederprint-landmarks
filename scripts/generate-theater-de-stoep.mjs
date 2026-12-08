import { box, ccw, downFaces, hull, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug='theater-de-stoep';
const origin=[82235,429760];
const angle=37.48*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.29;
const base=-1.375;
const h=nap=>nap-groundNap;
const bag='NL.IMBAG.Pand.0612100000039658';
const footprint=ccw([[-6.47,27.53],[-8.16,27.13],[-9.81,26.60],[-11.41,25.94],
  [-12.94,25.12],[-43.20,7.24],[-47.01,6.85],[-28.57,-28.20],[-16.06,-21.50],
  [38.46,-21.49],[38.43,19.68],[9.05,25.86],[5.53,26.57],[2.14,27.29],[.44,27.64],
  [-1.27,27.84],[-3.02,27.87],[-4.75,27.77]]);
const whole=prism(footprint,base,h(31));

function slabUnder(outline,[a,b,c]) {
  const n=Math.hypot(a,b,1);
  return prism(outline,base,h(30)).trimByPlane([a/n,b/n,-1/n],-h(c)/n);
}

const plinth=slabUnder(footprint,[.002,-.006,6.94]);
// Lage terrasdaken langs de toneeltoren, met de schuine overgang naar de foyer.
const southTerrace=slabUnder([[-19.71,-22.87],[-14.76,-21.52],[-5.25,-13.75],
  [35.34,-13.35],[35.37,-21.82]],[-.0001,-.01387,10.22967]).intersect(whole);
const northTerrace=slabUnder([[-10.33,15.10],[-5.66,14.61],[-1.95,19.65],
  [1.73,15.75],[15.3,17.78],[35.42,18.48],[35.58,20.36],
  [9.05,26.04],[5.55,26.75],[2.12,27.48],[.40,27.84],[-1.28,27.97],
  [-3.15,27.98],[-4.92,27.89]],[.00797,-.00329,10.48635]).intersect(whole);
const terraceFold=slabUnder([[-13.53,15.91],[-10.13,15.06],[-9.30,15.53],
  [-4.54,27.92],[-7.03,27.62],[-9.43,26.92]],[.87148,-.34515,24.13853])
  .intersect(whole);

// De lage witte lus rond de foyer en de geknikte kleine-zaalkap.
// De doorlopende kniklijn ligt waar de twee ingemeten hellingen elkaar raken.
const foyerBelt=slabUnder([[-46.92,6.72],[-43.53,7.09],[-13.69,16.18],[-11.31,16.78],
  [-9.77,15.79],[-7.31,14.83],[-3.90,18.35],[-2.15,20.40],[.42,16.03],
  [-3.34,11.02],[-5.60,8.17],[-8.19,6.25],[-23.66,6.05],[-27.35,5.08],
  [-37.44,-.68],[-20.82,-24.12],[-28.64,-28.33]],[-.0558,-.02383,11.7829]).intersect(whole);
const smallHallWest=slabUnder([[-37.73,-.69],[-27.38,5.23],[-26.53,4.59],[-11.27,-16.90],
  [-16.30,-21.25],[-20.98,-24.42]],[.11438,.08198,19.17612]).intersect(whole);
const smallHallEast=slabUnder([[-27.02,4.62],[-23.65,6.11],[-8.07,6.38],[-6.49,7.53],
  [-5.62,8.42],[-3.85,6.45],[-2.54,-11.36],[-11.47,-17.02]],[-.09633,-.06992,14.19086]);
const foldedJunction=slabUnder([[-17.13,-21.17],[-11.52,-16.77],[-3.41,-11.74],
  [-2.77,-11.57],[-2.97,-13.56],[-5.26,-14.29],[-10.70,-18.48],[-14.76,-21.59]],
  [.068,.357,21.98]).intersect(whole);

// De hoofdgolf is enkelgekromd. De dwarsmaat volgt de hoekpunten van de huid.
const stageOutline=[[-5.87,6.12],[-5.55,8.57],[-3.35,11.05],[-1.10,13.88],
  [1.30,16.03],[3.32,16.82],[6.58,17.76],[9.12,17.88],[15.18,18.02],
  [35.43,18.57],[38.49,18.66],[38.49,-14.97],[35.33,-14.68],[20.65,-13.40],
  [19.71,-13.49],[17.31,-14.21],[15.19,-13.72],[9.23,-12.33],[8.56,-14.11],
  [5.66,-13.52],[3.26,-12.65],[1.68,-13.39],[.15,-11.92],[-.40,-10.07],
  [-2.63,-11.39],[-5.58,-12.92]];
const wave=[[-6.02,14.32],[-4.45,14.68],[-3.12,15.14],[-1.72,15.99],
  [-.15,17.18],[1.92,19.18],[4.30,21.50],[6.75,23.04],[9.17,24.35],
  [12.13,25.44],[15.20,26.50],[17.66,26.69],[24.50,26.79],[32.10,26.89],[38.63,26.79]];
const roofProfile=[[wave[0][0],base],[wave.at(-1)[0],base],...wave.toReversed()
  .map(([x,nap])=>[x,h(nap)])];
const stage=prism(roofProfile,-17,21)
  .transform([1,0,0,0, 0,0,1,0, 0,1,0,0, 0,0,0,1])
  .intersect(prism(stageOutline,base,h(31))).intersect(whole);

// Eén kleine gemeten dakopbouw. De dunste delen vallen onder de printschaal.
const equipment=box(19.51,-11.27,h(26.56),21.04,-10.12,h(28.80));
let building=union([plinth,southTerrace,northTerrace,terraceFold,
  foyerBelt,smallHallWest,smallHallEast,foldedJunction,stage,equipment]);

function wallMapper(a,b) {
  const l=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const dx=(b[0]-a[0])/l;
  const dy=(b[1]-a[1])/l;
  return {length:l, point:(u,t,nap)=>[a[0]+u*dx-t*dy,a[1]+u*dy+t*dx,h(nap)]};
}

function wallCut(a,b,{left,right,lo,hi,depth,out=1.15,rise=1.16}) {
  const {point}=wallMapper(a,b);
  const corners=[];
  for(const [u,start,end] of [[left,lo[0],hi[0]],[right,lo[1],hi[1]]]) {
    corners.push(point(u,-out,start),point(u,depth,start),
      point(u,-out,end+out*rise),point(u,depth,end-depth*rise));
  }
  return hull(corners);
}

// Een zelfstandige steunwig onder de voorrand maakt de glazen plint als
// terugliggende pui leesbaar met behoud van de gemeten uitkragende bovenhoek.
const front0=[-47.01,6.85],front1=[-28.57,-28.20];
const frontRun=wallMapper(front0,front1).length;
const recesses=[wallCut(front0,front1,{left:-.78,right:frontRun+.57,
  lo:[2.15,1.30],hi:[10.55,10.37],depth:1.55})];
function glazing(a,b,{start=1.15,end=.95,step=3.96,width=3.19,bottom,top,depth=.34}) {
  const {length}=wallMapper(a,b);
  for(let u=start;u+width<length-end;u+=step) {
    recesses.push(wallCut(a,b,{left:u,right:u+width,
      lo:[bottom(u/length),bottom((u+width)/length)],
      hi:[top(u/length),top((u+width)/length)],depth,out:.52}));
  }
}
function frontInner(u) {
  const {point}=wallMapper(front0,front1);
  return point(u,1.55,groundNap).slice(0,2);
}
glazing(frontInner(0),frontInner(frontRun),{depth:.39,bottom:t=>2.79-.81*t,top:t=>6.93-.50*t});

// Aan de waterzijde volgt het glas de geleidelijke verandering van de hoogte.
glazing([-12.94,25.12],[-43.20,7.24],{step:3.72,width:2.86,depth:.39,
  bottom:t=>1.71+.8*t,top:t=>6.03+.50*t});
glazing([35.30,20.34],[9.05,25.86],{start:.66,step:3.82,width:3.11,depth:.42,
  bottom:t=>7.42-.42*t,top:t=>9.55-.22*t});
glazing([9.05,25.86],[-4.75,27.77],{start:.72,end:.27,step:3.92,width:3.13,depth:.35,
  bottom:t=>7.08-.72*t,top:t=>9.36-.36*t});
glazing([-28.57,-28.20],[-16.06,-21.50],{step:3.64,width:2.74,
  bottom:t=>2.18-.38*t,top:()=>5.84});
glazing([38.46,-21.49],[38.43,19.68],{start:2.08,step:5.86,width:2.79,
  bottom:t=>1.90+1.35*t,top:t=>4.64+1.50*t});
glazing([-16.06,-21.50],[38.46,-21.49],{start:1.61,step:6.37,width:3.22,
  bottom:()=>1.62,top:()=>4.53});

// Brede terugliggende gevelstroken onderscheiden de witte schaal van de lage
// toneel- en terrasbouw. De ondersnijding blijft steiler dan 45°.
recesses.push(wallCut([38.43,18.66],[9.12,17.88],{left:.35,right:28.46,
  lo:[10.74,11.72],hi:[17.08,13.97],depth:.86,out:1.0}));
recesses.push(wallCut([21,-14.19],[38.46,-14.94],{left:.52,right:16.98,
  lo:[10.68,10.67],hi:[15.14,16.92],depth:.82,out:.9}));

// De vlakke dakvloer ligt binnen de doorlopende opstaande toneeldakrand.
const recessedStageRoof=box(21.22,-12.80,h(26.39),37.24,17.14,h(30));
building=building.subtract(union([recessedStageRoof,...recesses]));
const unsupported=downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if(building.status()!=='NoError'||building.decompose().length!==1||building.genus()!==0||unsupported.length) {
  throw new Error('Controleer de aansluiting van gevelbanden, plint en toneelhuis');
}

await writeLandmark({
  slug,base,nodes:[['building:theater',building]],catalog:{
    name:'Theater De Stoep (Spijkenisse)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-39.03,10.98],[-43.62,8.30],[-46.82,7.97],[-46.51,3.53],
      [-43.93,-1.38],[-41.35,-6.28],[-38.76,-11.19],[-36.18,-16.10],[-33.60,-21.00],
      [-31.02,-25.91],[-27.05,-28.64],[-21.80,-25.82],[-16.54,-23.00],[-11.70,-22.60],
      [-6.31,-22.60],[-.92,-22.60],[4.46,-22.60],[9.85,-22.59],[15.24,-22.59],
      [20.63,-22.59],[26.01,-22.59],[31.40,-22.59],[39.55,-20.23],[39.54,-13.64],
      [39.52,-7.04],[39.52,-.70],[39.52,5.42],[39.53,11.53],[39.53,17.64],
      [36.31,21.25],[30.82,22.40],[5.49,27.70],[-15.92,24.63],[-20.54,21.90],
      [-25.17,19.17],[-29.79,16.44],[-34.41,13.71]],
    replacesBuildings:[bag],
    description:'Theater aan het Theaterplein met de gevouwen aluminium gevelbanden, een glazen foyer aan het water en de gebogen overgang naar het hoge toneelhuis.',
    realWorld:{
      address:'Theaterplein 1, Spijkenisse',bagRegisteredYear:2014,openedYear:2014,
      architect:'UNStudio, Ben van Berkel en Gerard Loozekoot',currentUse:'Theater met twee zalen',
      bagFootprintM2:3458.10,groundNapM:groundNap,foyerRoofMaxNapM:14.25,
      smallHallRoofNapM:16.48,stageRoofNapM:26.89,topAhn4NapM:26.915,
      topAhn5NapM:29.303,modelTopNapM:28.80,
    },
    sources:['https://theaterdestoep.nl/contact',
      'https://www.unstudio.com/projects/further/theatre-de-stoep/',
      'https://www.architectuur.org/bouwwerk/683/Theater_De_Stoep.html',
      'https://pbta.nl/en/projecten/theater-de-stoep-spijkenisse/',
      'https://www.metalocus.es/en/news/ben-van-berkel-unstudios-theatre-de-stoep-opens-its-doors-public',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0612100000039658',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
