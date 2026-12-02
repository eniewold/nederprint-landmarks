// Kogerkerk: kruisende kappen op de BAG-omtrek, met een houten vieringtoren.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='kogerkerk-koog-aan-de-zaan';
const origin=[115775,497404];
const angle=9.25*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.39;
const base=-.55;
const z=nap=>nap-groundNap;
const outline=[[-6.57, 6.83], [-6.55, 5.87], [-8.36, 5.84], [-8.35, 6.77], [-9.3, 6.77], [-9.31, 5.8], [-10.25, 5.77], [-10.25, 5.35], [-14.16, 5.4], [-14.17, 1.62], [-9.26, 1.29], [-9.24, -1.47], [-10.11, -1.47], [-10.11, -2.3], [-9.24, -2.3], [-9.25, -5.28], [-10.13, -5.28], [-10.14, -6.14], [-9.26, -6.25], [-9.28, -7.07], [-8.32, -7.1], [-8.26, -6.16], [-6.45, -6.24], [-6.48, -7.16], [-5.52, -7.19], [-5.49, -6.27], [-4.76, -6.29], [-4.48, -9.82], [-5.24, -9.82], [-5.24, -10.62], [-4.55, -10.61], [-4.44, -11.33], [-3.64, -11.33], [-3.64, -10.67], [-1.54, -10.66], [-1.43, -13.07], [3.29, -13.05], [3.35, -10.58], [5.57, -10.54], [5.58, -11.2], [6.37, -11.18], [6.47, -10.48], [7.1, -10.47], [7.08, -9.68], [6.33, -9.7], [6.54, -6.22], [7.33, -6.2], [7.36, -7.13], [8.3, -7.11], [8.28, -6.16], [10.7, -6.05], [10.74, -7.0], [11.69, -6.95], [11.7, -5.98], [12.62, -6.02], [12.65, -5.07], [11.67, -5.04], [11.72, -2.31], [12.68, -2.31], [12.67, -1.31], [14.49, -1.3], [14.44, 1.32], [12.68, 1.29], [12.65, 2.31], [11.69, 2.28], [11.66, 5.03], [12.58, 5.04], [12.58, 5.98], [11.64, 6.02], [11.65, 6.9], [10.7, 6.89], [10.71, 5.96], [8.04, 6.06], [8.08, 6.98], [7.16, 7.02], [7.12, 6.09], [6.36, 6.12], [6.12, 9.6], [6.95, 9.61], [6.94, 10.33], [6.1, 10.35], [5.99, 11.28], [5.3, 11.28], [5.3, 10.39], [3.12, 10.38], [2.95, 12.89], [-1.73, 12.78], [-1.79, 10.3], [-4.0, 10.23], [-4.01, 11.1], [-4.71, 11.09], [-4.79, 10.14], [-5.61, 10.11], [-5.61, 9.42], [-4.76, 9.43], [-4.91, 5.91], [-5.61, 5.89], [-5.63, 6.85], [-6.57, 6.83]];
const footprint=prism(outline,base,z(36));
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(36))));
}
const navePlanes=[[0,1.30,16.78],[0,-1.28,16.71]];
const nave=union([
  roof([-10.35,-7.3,12.76,-1.35],navePlanes),
  roof([-10.35,-1.36,11.67,1.36],navePlanes),
  roof([-10.35,1.35,12.76,7.15],navePlanes),
]);
const transept=roof([-5.72,-10.71,7.18,10.43],[[1.46,0,15.46],[-1.46,0,17.90]]);
const annexes=[
  roof([-14.24,1.17,-10.20,5.84],[[0,1.29,3.04],[0,-1.24,12.12]]),
  roof([11.64,-1.37,14.55,1.37],[[0,1.27,5.03],[0,-1.24,5.23]]),
  roof([-1.85,10.34,3.38,12.97],[[0,1.39,-6.14],[0,-1.39,26.43],[-1.39,0,7.65],[1.39,0,6.1]]),
  roof([-1.50,-13.14,3.41,-10.50],[[0,1.38,23.28],[0,-1.38,-9.20],[-1.38,0,7.78],[1.38,0,5.34]]),
];

const cx=.81,cy=-.18;
function ring(r,h) {
  const polygon=Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [cx+r*Math.cos(a),cy+r*Math.sin(a)];
  });
  return ring3(polygon,z(h));
}
const crossingFoot=hull([...ring(2.07,13.7),...ring(2.05,19.5),...ring(2.20,19.78),...ring(2.03,20.36)]);
const clockDrum=hull([...ring(1.95,19.92),...ring(1.94,22.0),...ring(2.12,22.42),...ring(2.04,22.72)]);
const posts=hull([...ring(1.94,22.49),...ring(1.75,26.14)]);
const hood=hull([...ring(1.71,25.71),...ring(2.12,26.39),...ring(2.06,26.64)]);
const spire=hull([...ring(2.02,26.51),...ring(1.06,28.38),...ring(.50,30.23),...ring(.46,31.70),[cx,cy,z(32.55)]]);
function oriented(x,y,nx,ny) {
  return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
}
function niche(project,width,sill,head,rise,depth) {
  const w=width/2;
  const xy=[[-w,sill],[w,sill],[w,head-rise],[.67*w,head-.38*rise],[0,head],[-.67*w,head-.38*rise],[-w,head-rise]];
  const section=(d,drop)=>xy.map(([u,h],i)=>[...project(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.36,-.43),...section(-depth,depth+.13)]);
}
const windows=[];
for(const [x,sign,ys] of [[-9.25,-1,[-3.63,-.73]],[11.68,1,[-3.55,3.72]]]) {
  for(const y of ys) windows.push(niche(oriented(x,y,sign,0),1.37,3.28,8.35,1.02,.37));
  windows.push(niche(oriented(sign>0?11.67:x,.10,sign,0),1.48,9.12,13.48,1.19,.41));
}
for(const [y,sign,xs] of [[10.30,1,[-2.81,4.27]],[-10.60,-1,[-2.75,4.55]]]) {
  for(const x of xs) windows.push(niche(oriented(x,y,0,sign),1.50,3.36,8.58,1.1,.43));
  windows.push(niche(oriented(.84,y,0,sign),1.56,9.24,13.86,1.28,.45));
}
for(const [y,sign] of [[-6.15,-1],[5.98,1]]) {
  for(const x of [-7.43,9.53]) windows.push(niche(oriented(x,y,0,sign),1.36,3.10,7.33,1.0,.38));
}
for(const [x,sign] of [[-4.63,-1],[6.36,1]]) {
  for(const y of [-8.35,8.27]) windows.push(niche(oriented(x,y,sign,0),1.30,3.12,7.55,.97,.36));
}
const bellPassages=['x','y'].map(axis=>{
  const section=d=>[[-.56,22.94],[.56,22.94],[.56,24.40],[0,25.45],[-.56,24.40]].map(([u,h])=>
    axis==='x'?[cx+d,cy+u,z(h)]:[cx+u,cy+d,z(h)]);
  return hull([...section(-2.20),...section(2.20)]);
});
for(let i=0;i<8;i++){
  const a=i*Math.PI/4;
  const nx=Math.cos(a),ny=Math.sin(a);
  if(i%2!==0) windows.push(niche(oriented(cx+1.68*nx,cy+1.68*ny,nx,ny),.80,22.91,25.43,.57,.36));
  if(i%2===0) windows.push(niche(oriented(cx+1.81*nx,cy+1.81*ny,nx,ny),.84,20.34,21.64,.53,.19));
}
// De gemetselde frontons staan boven het uiteinde van de vier zadeldaken.
const gableCaps=[];
for(const [x,y,alongX] of [[-8.75,.02,true],[11.10,.07,true],[.84,-10.12,false],[.84,9.91,false]]) {
  const section=(h,w)=>ring3(alongX?[[x-.46,y-w],[x+.46,y-w],[x+.46,y+w],[x-.46,y+w]]:
    [[x-w,y-.42],[x+w,y-.42],[x+w,y+.42],[x-w,y+.42]],z(h));
  gableCaps.push(hull([...section(15.30,.61),...section(17.80,.59),...section(18.14,.72),...section(18.35,.61)]));
}
const church=union([prism(outline,base,z(2.20)),nave,transept,...annexes,crossingFoot,clockDrum,posts,hood,spire,...gableCaps])
  .subtract(union([...windows,...bellPassages]));
const parts=church.decompose();
if(church.status()!=='NoError'||parts.length!==1||church.genus()!==3) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Kogerkerk (Koog aan de Zaan)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-16,2],[-16,5],[-11,7],[-8,8],[-6,10],[-5,12],[-3,14],[1,14],[5,13],
      [7,11],[8,8],[11,8],[14,6],[15,3],[16,0],[15,-4],[13,-7],[10,-8],[7,-10],
      [5,-13],[1,-14],[-3,-13],[-6,-11],[-8,-8],[-11,-7],[-12,-3]],
    replacesBuildings:['NL.IMBAG.Pand.0479100000001809'],
    description:'De Kogerkerk met vier puntgevels, kruisende zadeldaken, lage aanbouwen en een open achtzijdige vieringtoren.',
    realWorld:{construction:'1685–1686; kruiskerk 1824–1825; herbouw toren 1920–1922',nationalMonument:39932,
      groundNapM:groundNap,naveRoofRidgeNapM:16.74,spireNapM:32.55,bagFootprintM2:417.11},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/39932',
      'https://www.kogerkerk.nl/geschiedenis-kerkgebouw/',
      'https://www.dbnl.org/tekst/agt_001wate01_01/agt_001wate01_01_0013.php',
      'https://www.rodi.nl/zaanstad/uit/372955/wat-ziet-de-kerstengel-op-24-december-',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000001809',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
