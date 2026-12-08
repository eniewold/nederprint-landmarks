import { ccw, CrossSection, Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlands-hervormde-kerk-nieuw-beijerland';
const origin = [82718, 425202];
const angle = -1.32 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .77;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },prism(outline,base,z(25)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// De zaalkerk heeft een omlopend dakschild aan de oostzijde en een ingebouwde westtoren.
const hall = fromPlanes([[-18.137,-8.07],[4.807,-8.07],[4.809,-6.18],[5.043,-5.99],
  [5.176,4.843],[-18.308,4.713]],[
  [.001,1.138,16.765],[.013,-1.171,13.686],[-1.134,.003,13.537],
]);

// De Hoeksteen bestaat uit een lage verbindingskap, een plat noorddeel en de dwarskap.
const link = fromPlanes([[4.602,-6.176],[11.785,-5.893],[11.911,4.679],
  [4.951,4.847]],[
  [.001,.674,7.728],[.001,-.518,6.860],
]);
const northAddition = fromPlanes([[5.571,4.609],[11.684,4.569],[11.692,9.209],[5.77,9.276],
  [5.771,4.832]],[
  [-.004,.003,3.862],
]);
const crossRoof = fromPlanes([[11.359,-5.831],[11.525,-6.752],[18.708,-6.587],[18.661,9.149],
  [10.735,9.230],[10.732,4.851]],[
  [-.706,-.008,18.230],[.728,.008,-2.945],[-.011,.948,11.132],[.009,-.990,14.114],
]);

const towerX = -16.42;
const towerY = -1.44;
function square(r, shiftX=0, shiftY=0) {
  return rect(towerX+shiftX-r,towerY+shiftY-r,towerX+shiftX+r,towerY+shiftY+r);
}
function octagon(r, shiftX=0, shiftY=0) {
  const x = towerX+shiftX;
  const y = towerY+shiftY;
  const corner = r*(Math.sqrt(2)-1);
  return [[-r,-corner],[-corner,-r],[corner,-r],[r,-corner],
    [r,corner],[corner,r],[-corner,r],[-r,corner]].map(([u,v])=>[x+u,y+v]);
}
const tower = loft([
  [base+groundNap,rect(-18.294,-3.248,-14.634,.388)],
  [14.47,rect(-18.276,-3.244,-14.611,.375)],
  [15.18,rect(-18.280,-3.238,-14.615,.376)],
  [18.96,rect(-18.265,-3.219,-14.608,.369)],
]);
const cornice = loft([
  [18.58,square(1.775)],[18.91,square(2.066)],
  [19.25,square(2.103)],[19.49,square(1.965)],
]);
const spireNap = 29.82;
const spire = loft([
  [19.20,square(1.97)],[19.76,octagon(1.31,-.047,.070)],
  [20.35,octagon(.951,-.087,.105)],[21.21,octagon(.822,-.104,.153)],
  [25.37,octagon(.455,-.166,.216)],[28.57,octagon(.128,-.215,.261)],
  [spireNap,[[-16.672,-1.148]]],
]);

// De gebogen schouders vormen samen één uitgewerkt dwarsprofiel van de westgevel.
const shoulders = [
  [-8.06,9.33],[-7.01,9.60],[-6.06,10.06],[-5.19,10.78],[-4.45,11.81],
  [-3.88,12.95],[-3.23,14.96],[.41,14.96],[.91,13.14],[1.56,11.99],
  [2.26,10.97],[3.02,10.20],[3.89,9.65],[4.711,9.34],
];
const frontProfile = [[-8.061,base],[4.708,base],...shoulders.slice().reverse().map(([y,h])=>[y,z(h)])];
const front = Manifold.extrude(new CrossSection([ccw(frontProfile)]),.89)
  .transform([-.013,1,0,0, 0,0,1,0, 1,0,0,0, -18.304,0,0,1]);

function pilaster(y, width, height) {
  return loft([
    [base+groundNap,rect(-18.447,y-width/2,-17.98,y+width/2)],
    [height-.53,rect(-18.447,y-width/2,-17.98,y+width/2)],
    [height,rect(-18.017,y-width*.45,-17.93,y+width*.45)],
  ]);
}

function relief([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h])=>[x+nx*distance-ny*along,y+ny*distance+nx*along,z(h)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const outline=[[-r,sill],[r,sill],...Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  })];
  const raised=outline.map(([x,h])=>[x,h+(h>=shoulder ? depth+.65 : 0)]);
  return hull([...relief(point,normal,outline,-depth),...relief(point,normal,raised,.61)]);
}
function disc(point,normal,radius,level,depth) {
  const outline=shift=>Array.from({length:18},(_,i)=>{
    const a=i*Math.PI/9;
    return [radius*Math.cos(a),level+shift+radius*Math.sin(a)];
  });
  return hull([...relief(point,normal,outline(0),-depth),...relief(point,normal,outline(depth+.48),.43)]);
}

const cuts = [
  arch([-18.26,-1.442],[-1,0],2.42,.84,3.75,.93,.56),
  arch([-18.27,-1.452],[-1,0],1.79,6.21,8.29,.82,.59),
  disc([-18.274,-1.44],[-1,0],.817,12.74,.22),
  arch([-15.88,-8.067],[0,-1],1.54,.83,2.77,.69,.45),
  arch([18.70,-4.37],[1,0],1.12,1.71,3.47,.45,.31),
  arch([18.68,6.54],[1,0],1.08,1.81,3.53,.44,.30),
  arch([7.15,-6.09],[0,-1],1.22,1.42,3.24,.39,.33),
  arch([14.84,-6.675],[0,-1],1.13,1.77,3.49,.42,.31),
];
for (const x of [-11.96,-7.77,-3.54,.73]) {
  cuts.push(arch([x,-8.068],[0,-1],1.91,3.02,6.18,.88,.57));
}
for (const x of [-12.01,-7.84,-3.65,.58]) {
  const y=4.713+(x+18.308)*.00554;
  cuts.push(arch([x,y],[0,1],1.90,2.94,6.04,.91,.55));
}
for (const [px,py,nx,ny] of [[-18.27,-1.423,-1,0],[-14.616,-1.419,1,0],
  [-16.42,-3.221,0,-1],[-16.414,.37,0,1]]) {
  cuts.push(arch([px,py],[nx,ny],.97,15.77,16.72,.38,.43));
  cuts.push(disc([px,py],[nx,ny],.724,17.99,.23));
}

const church = union([hall,link,northAddition,crossRoof,front,tower,cornice,spire,
  pilaster(-3.78,.92,9.56),pilaster(.93,.95,9.51)]).subtract(union(cuts)).simplify(.00015);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Nederlands Hervormde Kerk (Nieuw-Beijerland)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-20.25,-8.31],[-20.55,-5.45],[-20.68,-2.75],[-20.68,.22],
    [-20.72,3.06],[-20.57,5.75],[-17.30,6.74],[-14.15,6.71],[-11.12,6.77],[-7.95,6.85],
    [-4.26,6.86],[-.9,6.81],[3.68,7.34],[4.68,10.21],[7.71,11.19],[10.98,11.13],
    [14.85,11.04],[18.45,10.98],[20.41,8.72],[20.49,5.68],[20.55,2.40],
    [20.57,-1.18],[20.60,-4.55],[19.67,-8.56],[16.62,-8.65],[13.17,-8.80],[10.03,-8.22],
    [6.82,-8.46],[3.59,-9.95],[-.17,-9.92],[-3.83,-9.96],[-7.44,-9.98],[-10.87,-9.97],
    [-14.45,-9.91],[-17.76,-9.88]],
  replacesBuildings:['NL.IMBAG.Pand.0588100001018935'],
  description:'Zaalkerk met gebogen westgevel, ingebouwde vierkante toren met ingesnoerde naaldspits, en de lage aanbouw De Hoeksteen.',
  realWorld:{address:'Kerkstraat 22, Nieuw-Beijerland',builtYearBAG:1703,construction:'Huidige zaalkerk 1826, spits hersteld in 1845',
    monumentNumber:30392,bagFootprintM2:509.1,groundNapM:groundNap,naveRidgeNapM:15.24,
    highestAHN5NapM:29.951,spireApexNapM:spireNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/30392',
    'https://nieuw-beijerland.protestantsekerk.net/geschiedenis',
    'https://nieuw-beijerland.protestantsekerk.net/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0105.php',
    'https://www.rd.nl/artikel/1100071-ds-j-reehorst-in-nieuw-beijerland-begraven',
    'https://www.rijnmond.nl/nieuws/1543427/dominee-ad-pors-uit-nieuw-beijerland-na-vrachtwagendrama-in-dit-dorp-is-misschien-wel-nooit-meer-een-normaal',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0588100001018935','https://www.ahn.nl/ahn-viewer'],
}});
