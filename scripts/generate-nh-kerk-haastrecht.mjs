import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug = 'nh-kerk-haastrecht';
const origin = [112897,446013];
const angle = 7.21 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .91;
const base = -.90;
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


const mainRoof = [[-.012,-1.622,17.289],[-.009,1.608,19.438]];
const nave = roofed([[-11.53,-8.93],[6.62,-8.67],[6.62,7.36],[-11.11,7.18],[-11.31,1.7]],mainRoof);
const transeptEastSlab = [-2.332,.053,33.089];
const northTransept = roofed(rect(2.27,-1.84,10.36,13.83),[transeptEastSlab,[2.422,.04,2.696]]);
const southTransept = roofed(rect(2.30,-13.80,10.49,1.37),[transeptEastSlab,[2.374,-.146,2.965]]);
const eastEnd = roofed(rect(6.34,-4.28,13.79,2.62),[[.071,2.684,19.511],[-.011,-2.529,17.016]]);
const eastAnnex = roofed(rect(9.84,2.36,13.98,11.44),[[-.025,.003,4.576]]);
const westAnnex = roofed(rect(-1.11,8.15,2.53,13.61),
  [[-.711,.018,4.694],[.761,.010,4.163]]);
const northBay = roofed(rect(1.0,7.04,2.74,9.88),[[.029,.68,-2.299],[-.09,-.87,14.01]]);
const gableBays = [
  roofed(rect(-7.74,-8.94,-3.93,-6.76),[[-1.844,-.386,-4.265],[2.127,-.419,19.107]]),
  roofed(rect(-1.20,-8.83,2.27,-7.07),[[2.242,-.166,6.631],[-1.814,-.252,9.228]]),
  roofed(rect(-7.52,5.40,-3.80,7.27),[[1.98,.173,19.29],[-2.219,.117,-3.076]]),
  roofed(rect(-.26,5.21,2.04,7.40),[[2.159,.112,6.373],[-1.865,.105,11.178]]),
];
const towerFoot = [[-14.02,-4.55],[-10.70,-4.57],[-10.65,-4.36],[-6.58,-4.36],
  [-6.58,2.34],[-11.03,2.32],[-13.09,1.99],[-13.17,-1.58],[-13.96,-2.11]];
const stoneTower = taper(towerFoot,rect(-12.93,-4.20,-6.34,2.19),groundNap+base,20.56);
const ledge = taper(rect(-12.71,-4.02,-6.53,2.04),rect(-13.06,-4.38,-6.14,2.37),19.91,20.73);
const bellRoom = prism(rect(-12.23,-3.61,-6.96,1.68),relative(20.64),relative(25.50));
const bellCornice = taper(rect(-12.18,-3.57,-7.01,1.64),rect(-12.52,-3.94,-6.69,2.04),25.07,25.69);
const towerX = -9.60, towerY = -1.00;
const oct = (r,corner) => [[-r,-r+corner],[-r+corner,-r],[r-corner,-r],[r,-r+corner],
  [r,r-corner],[r-corner,r],[-r+corner,r],[-r,r-corner]].map(([x,y])=>[towerX+x,towerY+y]);
const lowerLantern = prism(oct(1.92,.80),relative(25.62),relative(29.72));
const lanternCap = taper(oct(1.89,.77),oct(2.17,.92),29.31,29.91);
const firstCap = taper(oct(2.15,.92),oct(1.23,.52),29.89,31.43);
const highLantern = prism(oct(1.24,.52),relative(31.37),relative(33.38));
const highCap = taper(oct(1.21,.51),oct(1.45,.63),33.05,33.59);
const crown = hull([...ring3(oct(1.43,.62),relative(33.57)),...ring3(oct(.65,.27),relative(34.84)),
  [towerX,towerY,relative(36.13)]]);
const buttresses = [];
const cuts = [];
for (const x of [3.02,9.51]){
  buttresses.push(taper(rect(x-.55,-14.53,x+.55,-13.43),rect(x-.47,-13.93,x+.47,-13.53),groundNap+base,8.40));
  buttresses.push(taper(rect(x-.55,13.38,x+.55,14.49),rect(x-.47,13.38,x+.47,13.93),groundNap+base,8.40));
}
for (const side of [-1,1]){
  const face=side===-1?-13.80:13.83;
  for(const x of [4.23,6.28,8.44]){
    cuts.push(archedRecess(x,face,1,0,0,-side,1.40,3.54,10.14,.42));
  }
  for(const x of [-5.97,.78]){
    if(side===-1) cuts.push(archedRecess(x,-8.94,1,0,0,1,1.52,2.86,7.80,.43));
  }
  for(const x of [-5.45,1.16]){
    if(side===1) cuts.push(archedRecess(x,7.24,1,0,0,-1,1.52,2.88,7.72,.44));
  }
}
cuts.push(archedRecess(-13.63,-.69,0,1,1,0,1.42,1.1,4.32,.56),
  archedRecess(13.79,-.65,0,1,-1,0,2.04,3.11,10.16,.52));
const squareFaces = [[-12.23,-.97,0,1,1,0],[-6.96,-.97,0,1,-1,0],
  [-9.60,-3.61,1,0,0,1],[-9.60,1.68,1,0,0,-1]];
for (const [x,y,tx,ty,ix,iy] of squareFaces){
  for(const shift of [-1.52,0,1.52]){
    cuts.push(archedRecess(x+tx*shift,y+ty*shift,tx,ty,ix,iy,.97,21.52,24.82,shift===0?.52:.32));
    cuts.push(archedRecess(x-ix*.61+tx*shift,y-iy*.57+ty*shift,tx,ty,ix,iy,1.02,13.55,19.27,.45));
  }
}
for (let i=0;i<8;i++){
  const outline=oct(1.92,.80), [a,b]=outline[i], [c,d]=outline[(i+1)%8];
  const norm=Math.hypot(c-a,d-b), tx=(c-a)/norm, ty=(d-b)/norm;
  cuts.push(archedRecess((a+c)/2,(b+d)/2,tx,ty,-ty,tx,.98,26.32,29.35,.49));
  const small=oct(1.24,.52), [e,f]=small[i], [g,h]=small[(i+1)%8];
  cuts.push(archedRecess((e+g)/2,(f+h)/2,tx,ty,-ty,tx,.90,31.88,32.96,.21));
}
const detailed = union([nave,northTransept,southTransept,eastEnd,eastAnnex,westAnnex,northBay,
  ...gableBays,stoneTower,ledge,bellRoom,bellCornice,lowerLantern,lanternCap,firstCap,
  highLantern,highCap,crown,...buttresses]).subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde kerk (Haastrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15.72,-6.14],[-14.5,-8.40],[-10.2,-10.65],[-7.58,-11.1],[-4.45,-11.16],
    [1.01,-13.96],[3.55,-15.86],[6.73,-15.87],[9.90,-15.70],[11.68,-13.52],
    [5.82,15.08],[2.61,15.41],[13.93,-5.56]],
  replacesBuildings:['NL.IMBAG.Pand.0623100001971566'],
  description:'Laatgotische kruiskerk zonder het oude koor, met korte schip, hoog dwarsschip, lage aanbouwen en een renaissancebekroning met twee achtkante lantaarns.',
  realWorld:{address:'Kerkplein 9, Haastrecht',monument:19939,groundNapM:groundNap,nokNapM:18.83,ahnTowerNapM:36.005,bagFootprintM2:530.009},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/19939','https://www.pghaastrecht.nl/hervormde_kerk',
    'https://www.openmonumentendag.nl/monument/hervormde-kerk-haastrecht/',
    'https://commons.wikimedia.org/wiki/File:Kerk_en_toren,_exterieur_overzicht_-_Haastrecht_-_20099473_-_RCE.jpg',
    'https://commons.wikimedia.org/wiki/File:Toren_-_Haastrecht_-_20099549_-_RCE.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0623100001971566','https://www.ahn.nl/ahn-viewer'],
}});
