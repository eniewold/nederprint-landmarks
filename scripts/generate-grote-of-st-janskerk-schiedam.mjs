import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-of-st-janskerk-schiedam';
const groundNAP = .08;
const base = -.72;
const relative = nap => nap - groundNAP;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  }, prism(outline,lo,relative(60)));
}

function tapered(lower, upper, start, end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}

const middleWest = roofed(rect(-24.99,-3.48,14.25,8.35),[[.034,1.542,18.627],[-.023,-1.553,26.275]]);
const middleEast = roofed([[13.96,-2.36],[29.21,-2.34],[32.42,-.50],[33.95,2.77],
  [33.75,4.38],[32.35,7.44],[29.11,8.24],[13.96,8.19]],
 [[-.028,1.559,16.476],[-.004,-1.535,24.913],[-1.156,-.651,53.982],[-1.277,.577,53.941]]);
const south = roofed([[-25.05,-13.57],[29.13,-14.05],[29.15,-2.16],[-25.04,-2.11]],
 [[.018,1.503,33.755],[-.024,-1.373,9.224]]);
const northWest = roofed([[-24.82,7.96],[15.11,7.9],[15.11,19.36],[-24.82,19.66]],
 [[-.02,-1.485,41.733],[.024,1.622,.308]]);
const northEast = roofed([[14.83,7.89],[32.14,7.85],[32.12,16.18],[29.98,16.18],[29.98,16.78],[14.83,16.80]],
 [[-.016,-1.557,38.226],[.031,1.707,-1.95]]);
const northWestGable = roofed([[-32.32,8.47],[-23.94,8.39],[-23.94,19.65],[-32.10,19.82]],
 [[-1.09,.007,-18.798],[1.192,-.002,46.031]]);
const southWest = roofed([[-36.5,-11.63],[-33.83,-7.01],[-25.01,-7.11],[-25.01,-13.58]],
 [[.229,1.29,27.923],[-.177,-1.236,-9.88],[.874,-.208,36.095]]);
const southVestibule = roofed([[-33.90,-2.30],[-24.89,-2.43],[-24.90,-8.60],[-30.94,-8.51],[-33.95,-6.84]],[[.014,-.039,2.993]]);
const northPortal = roofed(rect(-6.31,18.98,-3.43,21.10),[[1.25,0,15.10],[-1.25,0,2.95]]);
const sacristy = roofed([[27.96,-19.79],[34.03,-19.73],[33.94,-10.84],[28.01,-10.84]],
 [[-1.443,-.014,55.983],[1.364,.027,-30.879],[0,1.20,33.01]]);
const eastSouth = roofed([[28.26,-13.99],[33.92,-13.77],[33.76,-9.98],[32.95,-2.55],[28.21,-2.30]],[[-.468,-.017,19.284]]);
const eastNorth = roofed([[28.38,7.79],[32.28,7.40],[33.21,8.67],[32.16,9.32],
  [32.12,16.18],[28.39,16.74]],[[-.448,.017,18.317]]);

const towerFoot = [[-34.72,-2.47],[-23.62,-2.50],[-23.61,8.63],[-33.99,8.73]];
const towerCrown = [[-34.24,-2.24],[-23.98,-2.26],[-23.99,8.26],[-34.03,8.32]];
const towerShoulder = [[-34.36,-2.36],[-23.88,-2.38],[-23.89,8.38],[-34.15,8.45]];
const tower = tapered(towerFoot,towerCrown,groundNAP+base,39.82);
const cornice = tapered(rect(-33.80,-2.05,-24.12,8.05),towerShoulder,38.93,40.44);
const square = rect(-32.68,-1.02,-25.15,6.51);
const octagonal = [[-32.44,1.22],[-30.41,-.73],[-27.48,-.73],[-25.48,1.24],
  [-25.48,4.21],[-27.43,6.22],[-30.48,6.22],[-32.44,4.23]];
const spire = hull([...ring3(square,relative(40.10)),...ring3(octagonal,relative(42.01)),
 [-29.05,2.69,relative(53.94)]]);
const cornerPosts = [
  [-34.01,-2.08],[-24.84,-2.08],[-24.83,7.47],[-33.90,7.47],
].map(([x,y])=>prism(rect(x,y,x+.72,y+.73),relative(39.6),relative(41.04)));

const southButts = [-24.45,-18.91,-13.64,-8.27,-3.0,2.28,7.51,12.76,19.24,23.84];
const northButts = [[-23.35,19.64],[-18.05,19.59],[-12.80,19.58],[-7.6,19.55],[-2.25,19.30],
  [3.1,19.29],[8.38,19.32],[14.48,19.30],[19.09,16.74],[23.58,16.79],[27.87,16.83]];
const buttresses = [];
for (const x of southButts) {
 const y = -13.6 - .009*(x+25.0);
 buttresses.push(tapered(rect(x-.43,y-1.34,x+.43,y+.22),rect(x-.39,y-.53,x+.39,y+.28),groundNAP+base,11.44));
}
for (const [x,y] of northButts) {
 buttresses.push(tapered(rect(x-.55,y-.34,x+.55,y+1.39),rect(x-.46,y-.42,x+.46,y+.58),groundNAP+base,x<15?11.8:10.23));
}
for(const [x,y,dx,dy] of [[34.02,1.01,1.32,-.37],[33.94,5.08,1.27,.44],[32.34,7.84,.64,.64],[32.18,-1.42,.65,-.53]]){
 const foot=[[x-.78,y-.58],[x+.33,y-.56],[x+dx,y+dy-.43],[x+dx,y+dy+.40],[x+.27,y+.55],[x-.78,y+.57]];
 const top=rect(x-.62,y-.43,x+.30,y+.44);
 buttresses.push(tapered(foot,top,groundNAP+base,12.44));
}

function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}


function circularNiche(x,y,tx,ty,ix,iy,z,radius,depth) {
  return hull(Array.from({length: 16}, (_, step) => {
    const t = step*Math.PI/8;
    const u = radius*Math.cos(t);
    return [-.32,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(z+radius*Math.sin(t)-1.15*(d+.32))]);
  }).flat());
}

const cuts=[];
for (let i=0;i<southButts.length-1;i++){
 const x=(southButts[i]+southButts[i+1])/2;
 cuts.push(pointed(x,-13.60-.009*(x+25),1,0,0,1,2.42,3.10,12.90,.76));
}
for (let i=0;i<northButts.length-1;i++){
 const [x0,y0]=northButts[i], [x1,y1]=northButts[i+1];
 if(x0===14.48||x0===-7.6)continue;
 cuts.push(pointed((x0+x1)/2,(y0+y1)/2,1,0,0,-1,x1-x0>4.5?2.54:2.08,2.55,x0<15?12.58:11.49,.78));
}
cuts.push(pointed(-32.11,14.34,0,1,1,0,2.10,2.17,9.11,.75));
cuts.push(pointed(32.10,12.15,0,1,-1,0,2.44,5.30,15.65,.85));
cuts.push(pointed(32.81,5.98,-.44,.90,-.90,-.44,1.82,5.98,13.43,.79));
cuts.push(pointed(33.91,3.48,0,1,-1,0,1.96,5.97,13.64,.77));
cuts.push(pointed(32.80,.26,.45,.89,-.89,.45,1.74,5.95,13.30,.75));
cuts.push(pointed(34.0,-15.44,0,1,-1,0,1.31,2.00,6.22,.58));
cuts.push(pointed(-34.55,3.12,0,1,1,0,2.98,.61,9.63,.88));
for (const [x,y,tx,ty,ix,iy] of [[-34.30,2.85,0,1,1,0],[-23.94,3.08,0,1,-1,0],
 [-29.06,-2.40,1,0,0,1],[-29.07,8.55,1,0,0,-1]]){
 for (const d of [-3.02,0,3.02]){
  cuts.push(pointed(x+tx*d,y+ty*d,tx,ty,ix,iy,2.27,19.10,29.52,.88));
  cuts.push(pointed(x+tx*d,y+ty*d,tx,ty,ix,iy,2.28,30.18,38.50,d===0?.85:.57));
 }
 cuts.push(circularNiche(x,y,tx,ty,ix,iy,36.94,1.16,.94));
}
const merged=union([middleWest,middleEast,south,northWest,northEast,northWestGable,
 southWest,southVestibule,northPortal,sacristy,eastSouth,eastNorth,tower,cornice,spire,...cornerPosts,...buttresses]);
const church=new Manifold(merged.subtract(union(cuts)).getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Grote of Sint-Janskerk (Schiedam)',origin:[87016,437051],xAxis:[1,0],groundOffsetMetres:0,
 groundSamplePoints:[[-30.08,-16.13],[-25.86,-16.17],[-20.65,-16.21],[-14.16,-16.25],
  [-8.87,-16.48],[-3.2,-16.62],[3.32,-16.7],[9.18,-16.78],[15.34,-16.69],[21.4,-16.53]],
 replacesBuildings:['NL.IMBAG.Pand.0606100000006742'],
 description:'Driebeukige gotische hallenkerk met vijfzijdig hoogkoor, rechte zijkoren, lage sacristie en vierkante westtoren met naaldspits.',
 realWorld:{address:'Lange Kerkstraat 37, Schiedam',monument:33240,towerMonument:33241,
  construction:'14e–15e eeuw',groundNapM:groundNAP,ahnTopNapM:53.377,bagFootprintM2:2244.752},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/33240',
  'https://monumentenregister.cultureelerfgoed.nl/monumenten/33241','https://groteofsintjanskerkschiedam.nl/de-kerk-bezoeken/',
  'https://commons.wikimedia.org/wiki/Category:Grote_of_St._Janskerk_(Schiedam)',
  'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000006742','https://www.ahn.nl/ahn-viewer'],
}});
