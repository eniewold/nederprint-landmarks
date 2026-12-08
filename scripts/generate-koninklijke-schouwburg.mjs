import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='koninklijke-schouwburg';
const origin=[81563,455385];
const angle=-50.08*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.34;
const base=-.6875;
const h=nap=>nap-groundNap;
const bag='NL.IMBAG.Pand.0518100000215439';
const block=(x0,x1,y0,y1,z0,z1)=>box(x0,y0,z0,x1,y1,z1);

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline,planes,floor=base) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-h(c)/n);
  },prism(outline,floor,h(34)));
}

function facade(start,end) {
  const dx=end[0]-start[0];
  const dy=end[1]-start[1];
  const length=Math.hypot(dx,dy);
  return (u,d)=>[start[0]+(u*dx+d*dy)/length,start[1]+(u*dy-d*dx)/length];
}

function opening(face,centre,profile,depth) {
  const [x,y]=face(centre,0);
  const [u,v]=face(centre+1,0);
  const tx=u-x;
  const ty=v-y;
  // De achterkant van een nis loopt naar beneden zodat hij steunvrij blijft.
  return prism(profile.map(([dx,z])=>[dx,h(z)]),-depth,.69).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.22,0, x,y,0,1,
  ]);
}


function arched(face,centre,width,sill,spring,rise,depth) {
  const r=width/2;
  const arc=Array.from({length:7},(_,i)=>{
    const a=i*Math.PI/6;
    return [r*Math.cos(a),spring+rise*Math.sin(a)];
  });
  return opening(face,centre,[[-r,sill],[r,sill],...arc],depth);
}
function lintel(face,centre,width,sill,head,depth) {
  const r=width/2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,head],[-r,head]],depth);
}

const axisY=-1.38;
const curve=Array.from({length:25},(_,i)=>{
  const t=Math.PI/2-i*Math.PI/24;
  return [-45.19+6.46*Math.cos(t),axisY+7.08*Math.sin(t)];
});
const foreOutline=[[-48.94,-17.94],[-19.16,-17.94],[-19.10,15.58],[-30.54,15.38],
  [-49.02,15.21],[-48.98,5.69],...curve,[-48.94,-8.47]];
const frontBody=prism(foreOutline,base,h(16.79));
const frontMask=prism(foreOutline,base,h(24));

// De twee paleisvleugels hebben langshellingen en voor- en achterschilden.
// Een korte dwarskap verbindt de vleugels achter de holgebogen gevel.
const northRoof=roofed([[-47.11,5.25],[-20.30,4.81],[-19.80,10.84],
  [-19.99,15.52],[-47.11,15.21]],
  [[.021,-1.00,32.604],[-.003,1.008,10.746],[1.097,-.012,69.852],[-1.10,.02,-5.53]],h(15.89)).intersect(frontMask);
const southRoof=roofed([[-47.04,-17.88],[-19.29,-17.88],[-19.14,-8.39],
  [-47.04,-8.57]],
  [[-.009,1.095,35.612],[.010,-1.131,6.978],[1.125,.023,71.335],[-1.10,-.01,-5.39]],h(15.90));
const transverseRoof=roofed([[-37.97,-10.28],[-30.14,-12.07],[-29.59,9.42],
  [-37.92,8.85]],[[1.222,.001,63.124],[-1.219,-.018,-20.136],[0,0,21.43]],h(15.99));
const curvedCrown=prism([[-47.01,-9.19],[-37.69,-9.15],[-37.69,6.10],
  [-47.04,6.10],[-45.19,5.70],...curve.slice(1,-1),[-45.19,-8.46]],h(16.32),h(17.06)).intersect(frontMask);

function pediment(x,y0,y1,z0,top) {
  const mid=(y0+y1)/2;
  const rise=(top-z0)/(mid-y0);
  const bevel = 0.84;
  const normal = Math.hypot(1,bevel);
  return roofed(rectangle(x,x+1.50,y0,y1),[[0,rise,z0-rise*y0],[0,-rise,z0+rise*y1]],h(15.88))
    .trimByPlane([1/normal,0,bevel/normal],(x+bevel*h(16.24))/normal);
}
const pediments=[pediment(-49.13,-17.89,-8.48,16.89,19.01),
  pediment(-49.19,5.75,15.17,16.88,19.03)];
const glassBay=roofed([[-48.63,18.15],[-48.25,17.16],[-48.22,15.05],[-30.56,15.22],
  [-30.58,17.35],[-30.22,18.36],[-33.19,19.32],[-36.26,19.89],[-39.37,20.06],
  [-42.48,19.84],[-45.54,19.22]],[[0,-.009,8.256]]);

const foot=groundNap+base;
function profileAlongX(section,x0,x1) {
  return prism(section.map(([y,nap])=>[y,h(nap)]),x0,x1)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1]);
}

const hallProfile=[[-8.57,16.36],[-5.93,18.62],[-3.76,19.59],
  [-.44,19.15],[3.88,15.34]];
const hall=profileAlongX([[hallProfile[0][0],foot],[hallProfile.at(-1)[0],foot],
  ...hallProfile.toReversed()],-30.17,-7.68);
const hallNorth=roofed([[-28.13,3.54],[-8.68,3.55],[-8.69,11.81],[-27.90,11.87]],
  [[-.006,.001,15.267]]);
const hallSouth=roofed([[-20.42,-18.54],[-9.02,-18.59],[-7.68,-17.67],
  [-7.74,-8.22],[-20.43,-8.38]],[[-.007,.015,16.41]]);
const northLink=roofed([[-19.46,8.79],[-8.94,8.64],[-9.17,15.68],[-19.41,15.53]],
  [[-.001,-.002,8.422]]);

// Het hoge toneelhuis heeft een brede, gebogen koperen kap. Het lage
// noord- en zuiddeel sluiten als afzonderlijke gevel- en dakvlakken aan.
const stageProfile=[[-18.71,23.80],[-16.07,24.71],[-14.39,25.30],[-12.21,27.15],
  [-9.18,28.39],[-6.0,28.80],[-3.73,29.00],[-2.63,29.03],[-.57,28.94],
  [2.91,28.48],[5.91,27.67],[8.77,26.77]];
const stageRaw=profileAlongX([[stageProfile[0][0],foot],[stageProfile.at(-1)[0],foot],
  ...stageProfile.toReversed()],-9.17,12.05);
const stageFoot=roofed([[-9.22,-18.71],[12.10,-18.71],[12.10,8.77],[-9.22,8.77]],
  [[1.49,0,39.77],[0,0,29.08]]);
const stage=stageRaw.intersect(stageFoot);
const stageNorth=roofed([[-9.15,8.47],[16.89,8.49],[16.89,14.18],[-9.15,14.14]],
  [[.003,-.359,28.493]]);
const stageTopLink=roofed([[11.88,5.92],[17.04,5.92],[17.04,8.73],[11.88,8.73]],
  [[.004,-.083,26.08]]);
const outerNorth=roofed([[-6.68,13.96],[16.71,14.03],[16.66,20.60],[-6.74,20.42]],
  [[.003,-.351,16.195]]);
const outerSouth=roofed([[-8.77,-23.64],[1.44,-23.54],[2.12,-17.80],[-8.83,-17.79]],
  [[-.005,.46,15.706]]);
const stageBack=roofed([[11.64,-9.06],[19.63,-9.06],[19.62,8.65],[11.57,8.67]],
  [[-.023,-.004,21.628]]);
const backService=roofed([[11.43,-14.78],[18.79,-14.78],[18.68,-8.95],[11.43,-8.96]],
  [[.004,.033,18.397]]);

const rearLower=prism([[11.74,-18.80],[33.20,-19.98],[33.15,-15.84],[36.94,-15.83],
  [36.75,-16.23],[39.26,-16.98],[41.03,-13.86],[41.26,17.88],[19.45,18.37],
  [19.34,13.54],[18.27,13.72],[18.24,11.32],[16.70,11.30],[16.69,8.42],[11.68,8.46]],
  base,h(15.14));
const rearNorth=roofed([[19.45,10.79],[41.29,10.83],[41.25,18.00],[19.45,18.37]],
  [[-.001,.025,14.866]]);
const rearSlope=roofed([[19.49,7.19],[39.65,7.16],[39.60,13.11],[19.52,13.05]],
  [[-.001,-.219,18.034]]);
const rearSouth=roofed([[4.72,-20.16],[33.19,-19.98],[33.19,-15.81],
  [33.97,-14.54],[11.80,-14.46],[4.57,-18.50]],[[-.001,.970,32.295]]);
const rearSouthUpper=roofed([[18.56,-14.57],[33.88,-14.56],[34.36,-11.33],[18.61,-11.26]],
  [[.004,-.945,4.328]]);
const rearLowWing=roofed([[36.75,-16.23],[39.26,-16.98],[40.20,-14.55],[41.24,-10.28],
  [41.72,-4.98],[42.53,.39],[45.74,.47],[46.00,1.17],[58.91,.96],[58.91,19.05],
  [43.94,19.32],[43.92,17.97],[36.73,17.99]],[[.004,.002,11.193]]);
const rearTerrace=roofed([[40.17,-14.59],[43.26,-15.65],[44.66,-11.44],[46.09,-11.96],
  [50.21,-.89],[45.72,.53],[41.98,.43]],[[-.026,.010,5.574]]);
const rearEnd=roofed([[57.92,.98],[58.51,.97],[63.35,17.35],[58.72,17.52],[58.72,18.43],
  [57.87,18.41]],[[0,-.005,7.814]]);

const technical=[
  block(19.05,23.36,-8.95,-5.86,h(15.01),h(20.40)),
  block(25.66,27.80,-9.13,1.85,h(15.02),h(16.57)),
  block(32.50,36.53,11.14,14.61,h(15.06),h(16.06)),
  block(40.95,44.03,10.84,17.97,h(11.25),h(18.25)),
  block(49.03,53.27,5.92,10.29,h(11.25),h(13.31)),
  block(52.59,58.74,3.22,8.18,h(11.27),h(12.81)),
  block(37.93,43.84,6.41,11.87,h(11.26),h(13.32)),
];

const details=[];
const frontSouth=facade([-48.94,-8.47],[-48.94,-17.94]);
const frontNorth=facade([-48.98,15.21],[-48.98,5.69]);
for(const face of [frontSouth,frontNorth]) {
  for(const u of [1.88,4.72,7.63]) {
    details.push(arched(face,u,1.96,2.38,5.02,.92,.57),
      lintel(face,u,1.70,7.19,11.48,.46),
      lintel(face,u,1.70,12.72,15.07,.42));
  }
}
// De acht traveeën van het midden volgen de concave gevel in plaats van een rechte projectie.
for(const t of [-1.29,-.92,-.55,-.18,.19,.56,.93,1.30]) {
  const x=-45.19+6.46*Math.cos(t);
  const y=axisY+7.08*Math.sin(t);
  const len=Math.hypot(6.46*Math.sin(t),7.08*Math.cos(t));
  const ux=6.46*Math.sin(t)/len;
  const uy=-7.08*Math.cos(t)/len;
  const face=facade([x-.6*ux,y-.6*uy],[x+.6*ux,y+.6*uy]);
  details.push(lintel(face,.60,1.27,2.56,6.18,.43),
    lintel(face,.60,1.27,7.30,11.00,.40),
    lintel(face,.60,1.27,12.38,14.76,.39));
}
const northHistoric=facade([-19.32,15.48],[-49.02,15.21]);
for(const u of [2.33,5.80,9.26,12.72,16.20,19.64,23.09,26.61]) {
  details.push(lintel(northHistoric,u,1.31,9.01,12.12,.42),
    lintel(northHistoric,u,1.31,13.09,15.34,.40));
}
const modern=facade([16.89,14.18],[-9.15,14.14]);
for(let i=0;i<11;i++) {
  for(const sill of [13.35,16.11,18.88,21.62]) {
    details.push(lintel(modern,1.48+i*2.15,1.17,sill,sill+1.53,.33));
  }
}
const glassFront=facade([-30.22,18.36],[-39.37,20.06]);
const glassRear=facade([-39.37,20.06],[-48.63,18.15]);
for(const side of [glassFront,glassRear]) {
  for(const u of [1.55,4.34,7.22]) details.push(lintel(side,u,1.42,3.51,7.22,.13));
}

const courtyard=[[18.80,6.07],[18.87,-5.68],[22.49,-5.68],[23.05,9.72],[19.57,9.76],[19.62,6.08]];
const openCourt=prism(courtyard,h(1.11),h(34));
const pieces=[frontBody,northRoof,southRoof,transverseRoof,curvedCrown,...pediments,glassBay,
  hall,hallNorth,hallSouth,northLink,stage,stageNorth,stageTopLink,outerNorth,outerSouth,stageBack,
  backService,rearLower,rearNorth,rearSlope,rearSouth,rearSouthUpper,rearLowWing,rearTerrace,rearEnd,...technical];
const building=union(pieces).subtract(union([openCourt,...details]));
const unsupported=downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if(building.decompose().length!==1 || building.genus()!==0 || unsupported.length) {
  throw new Error('Controleer de voorgevel, de open binnenplaats en de dakaansluitingen');
}

await writeLandmark({
  slug, base, nodes:[['building:theater',building]], catalog:{
    name:'Koninklijke Schouwburg (Den Haag)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-50.25,-17.31],[-50.17,-13.12],[-50.25,-8.78],[-47.95,-5.14],
      [-46.29,-1.45],[-48.52,3.74],[-50.14,7.65],[-50.16,12.20],[-49.92,16.50],
      [-46.49,20.33],[-41.47,21.19],[-36.82,21.13],[-31.53,19.96],[-27.42,16.26],
      [-21.61,16.55],[-15.72,16.62],[-9.95,16.83],[-7.73,19.57],[-5.97,21.55],
      [.59,21.56],[7.95,21.62],[15.67,21.58],[17.54,20.39],[20.92,19.42],
      [27.58,19.44],[34.10,19.27],[41.57,19.21],[46.22,20.43],[52.65,20.49],
      [58.22,20.21],[63.33,18.55],[61.12,7.31],[52.21,-1.69],[46.96,-11.14],
      [38.76,-18.17],[34.28,-19.21],[31.68,-21.10],[26.28,-21.11],[20.62,-21.15],
      [14.52,-21.15],[8.67,-21.36],[3.22,-20.04],[1.07,-24.39],[-4.67,-24.38],
      [-10.05,-19.15],[-14.97,-19.04],[-20.10,-19.02]],
    replacesBuildings:[bag],
    description:'Koninklijke Schouwburg aan het Korte Voorhout, met de holgebogen paleisgevel tussen twee frontons, de historische zaal en het koperen toneelhuis.',
    realWorld:{
      address:'Korte Voorhout 3, Den Haag',bagRegisteredYear:1804,openedYear:1804,
      architect:'Pieter de Swart',stageHouseArchitect:'Charles Vandenhove / HTV Architecten',
      stageHouseCompletedYear:1999,monumentNumber:17646,currentUse:'Het Nationale Theater',
      groundNapM:groundNap,forecourtNapM:2.66,bagFootprintM2:3623.06,courtyardM2:56.82,
      hallRoofNapM:19.59,
      topAhn5NapM:29.029,topAhn4NapM:29.034,modelTopNapM:29.03,
    },
    sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/17646',
      'https://www.monumentenzorgdenhaag.nl/monumenten/korte-voorhout-3',
      'https://www.architectuur.org/bouwwerk/504/Uitbreiding_Koninklijke_Schouwburg.html',
      'https://fondationvandenhove.be/en/collection/koninklijke-schouwburg/',
      'https://www.hnt.nl/nl/duurzaamheid-gebouwen-jzlk',
      'https://commons.wikimedia.org/wiki/Category:Koninklijke_Schouwburg_Den_Haag',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000215439',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
