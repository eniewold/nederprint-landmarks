import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug = 'nieuwe-kerk-katwijk';
const origin = [87489,468755];
const angle = -17.40 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 6.01;
const base = -.95;
const relative = nap => nap - groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(46)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}


function archedRecess(x, y, tx, ty, ix, iy, width, sill, head, depth) {
  const radius = width / 2;
  const arch = Array.from({length: 9}, (_, i) => {
    const angle = i * Math.PI / 8;
    return [radius * Math.cos(angle), head - radius + radius * Math.sin(angle)];
  });
  return hull([[-radius,sill],[radius,sill],...arch].flatMap(([u,z], i) =>
    [-.25,depth].map(d => [x + u*tx + d*ix, y + u*ty + d*iy,
      relative(i < 2 ? z : z - 1.14*(d + .25))])));
}


const longRoof = [[-.005,1.575,33.966],[.004,-1.564,32.487]];
const crossRoof = [[1.558,-.004,32.724],[-1.575,.017,33.869]];
const platform = [[.001,.006,28.83]];
const westArm = roofed(rect(-21.26,-9.93,-1.91,9.07),[...longRoof,[1.536,.002,51.049],...platform]);
const eastArm = roofed(rect(1.42,-9.94,21.73,9.00),[[.008,1.584,34.061],[-.008,-1.557,32.466],
  [-1.582,-.004,52.733],...platform]);
const southArm = roofed(rect(-9.62,-15.96,10.08,-1.76),[...crossRoof,[.001,1.524,42.76],...platform]);
const northArm = roofed(rect(-9.64,1.55,10.09,17.67),[[1.57,-.001,32.924],[-1.587,-.001,33.73],
  [0,-1.37,47.41],...platform]);
const intersection = roofed(rect(-8.40,-8.99,8.70,9.00),platform);
const annexes = [
  roofed(rect(-14.97,8.68,-9.47,14.75),[[.658,.022,19.906],[.073,-.762,22.335]]),
  roofed(rect(9.77,8.69,15.42,14.73),[[-.846,-.048,23.781],[.042,-.696,19.966]]),
  roofed(rect(-14.94,-15.64,-9.47,-9.71),[[.008,.775,22.451],[.724,-.039,20.584]]),
  roofed(rect(9.85,-15.66,15.43,-9.74),[[-.02,.949,25.271],[-.842,.024,23.50]]),
];
const westGable = roofed(rect(-21.67,-4.23,-20.47,3.14),[[-.235,-1.621,18.486],[-.305,1.563,18.554]]);
const eastGable = roofed(rect(20.96,-3.93,22.11,3.06),[[.279,1.626,19.019],[.232,-1.675,18.315]]);
const southGable = roofed(rect(-3.29,-16.35,3.83,-15.46),[[-1.562,-.165,21.826],[1.67,-.237,20.088]]);
const tower = taper(rect(-3.36,11.31,3.77,19.45),rect(-3.31,12.15,3.71,19.45),groundNap+base,31.70);
const cornice = taper(rect(-3.29,12.22,3.69,19.41),rect(-3.86,11.64,4.27,19.94),31.10,31.98);
const towerDeck = taper(rect(-3.79,11.70,4.19,19.87),rect(-3.58,11.98,3.99,19.65),31.95,33.05);
const towerX = .20, towerY = 15.78;
const oct = (r,cut) => [[-r,-r+cut],[-r+cut,-r],[r-cut,-r],[r,-r+cut],
  [r,r-cut],[r-cut,r],[-r+cut,r],[-r,r-cut]].map(([x,y])=>[towerX+x,towerY+y]);
const belfry = taper(oct(2.12,.91),oct(1.92,.82),32.97,41.41);
const bellRoof = taper(oct(1.87,.80),oct(2.50,1.05),40.24,41.58);
const concaveSpireFoot = taper(oct(2.46,1.02),oct(1.55,.65),41.57,43.25);
const concaveSpire = taper(oct(1.56,.65),oct(1.02,.43),43.22,47.26);
const topLantern = prism(oct(1.01,.43),relative(47.20),relative(49.68));
const topCornice = taper(oct(1.00,.42),oct(1.18,.49),49.29,49.83);
const dome = hull([...ring3(oct(1.15,.49),relative(49.80)),...ring3(oct(.72,.31),relative(51.24)),
  [towerX,towerY,relative(52.22)]]);
const ornaments = [];
for (const x of [-3.02,3.43]) for (const y of [12.42,19.08]){
  const plinth=rect(x-.48,y-.48,x+.48,y+.48);
  ornaments.push(prism(plinth,relative(32.75),relative(33.76)),
    hull([...ring3(plinth,relative(33.74)),[x,y,relative(35.28)]]));
}
const pilasters = [];
for (const x of [-20.94,-15.38,-9.17,-3.01,3.28,9.41,15.69,21.36]){
  if(Math.abs(x)>19) continue;
  const edge = Math.abs(x)<10.02 ? -15.96 : -9.93;
  pilasters.push(taper(rect(x-.47,edge-.47,x+.47,edge+.31),
    rect(x-.40,edge-.31,x+.40,edge+.31),groundNap+base,17.50));
}
for(const side of [-1,1]) {
  const x = side < 0 ? -21.26 : 21.73;
  for(const y of [-9.33,-3.49,2.50,8.53]){
    pilasters.push(taper(rect(x-.48,y-.46,x+.48,y+.46),
      rect(x-.35,y-.42,x+.35,y+.42),groundNap+base,17.38));
  }
}
const cuts = [];
for(const [x,y,tx,ty,ix,iy] of [[-21.60,-.50,0,1,1,0],[22.08,-.50,0,1,-1,0],
  [.22,-16.34,1,0,0,1],[.20,19.45,1,0,0,-1]]) {
  for(const u of [-5.20,0,5.20]){
    const faceInset = u===0 ? 0 : .45;
    cuts.push(archedRecess(x+tx*u+ix*faceInset,y+ty*u+iy*faceInset,tx,ty,ix,iy,2.74,9.61,17.41,.63));
  }
  cuts.push(archedRecess(x,y,tx,ty,ix,iy,2.90,6.17,10.32,.81));
}
const rose = hull(Array.from({length:16},(_,i) => {
  const b=i*Math.PI/8;
  return [-.22,.47].map(d=>[.20+1.54*Math.cos(b),19.45-d,relative(24.55+1.54*Math.sin(b)-1.12*(d+.22))]);
}).flat());
cuts.push(rose);
for(const [y,side] of [[-15.93,-1],[17.65,1]]) {
  for(const x of [-6.30,6.70]){
    cuts.push(archedRecess(x,y,1,0,0,-side,2.80,9.81,17.46,.56));
  }
}
for (const [r,cut,lo,hi,width,depth] of [[1.99,.85,35.6,40.31,.91,.41],[1.01,.43,47.64,49.19,.90,.18]]) {
  const outline=oct(r,cut);
  for(let i=0;i<8;i++){
    const [a,b]=outline[i],[c,d]=outline[(i+1)%8];
    const l=Math.hypot(c-a,d-b), tx=(c-a)/l, ty=(d-b)/l;
    cuts.push(archedRecess((a+c)/2,(b+d)/2,tx,ty,-ty,tx,width,lo,hi,depth));
  }
}
const detailed = union([westArm,eastArm,southArm,northArm,intersection,...annexes,westGable,eastGable,southGable,
  tower,cornice,towerDeck,belfry,bellRoof,concaveSpireFoot,concaveSpire,topLantern,topCornice,dome,...ornaments,...pilasters])
  .subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Nieuwe Kerk (Katwijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-24.55,-8.28],[-24.55,-3.25],[-24.44,2.68],[-24.36,8.24],[-11.87,-17.24],
    [-7.58,-18.01],[-1.96,-17.98],[3.46,-18.04],[8.95,-18.00],[24.46,-8.22],[24.48,-3.12],
    [24.42,3.2],[24.41,8.4],[-5.66,20.91],[4.86,20.86]],
  replacesBuildings:['NL.IMBAG.Pand.0537100000000102'],
  description:'Neorenaissance kruiskerk van H.J. Jesse met vier grote kruisarmen, rijk gedetailleerde geveltoppen en hoge fronttoren met stenen achtkant en ingezwenkte spits.',
  realWorld:{address:'Voorstraat 79, Katwijk aan Zee',monument:23539,construction:'1886–1887',groundNapM:groundNap,nokNapM:28.83,ahnTowerNapM:52.066,bagFootprintM2:1243.760},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/23539',
    'https://commons.wikimedia.org/wiki/File:Katwijk_Nieuwe_Kerk.jpg',
    'https://commons.wikimedia.org/wiki/File:Katwijk-Nieuwe_kerk.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100000000102','https://www.ahn.nl/ahn-viewer'],
}});
