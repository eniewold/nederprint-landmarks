// Sint Ansfriduskerk in Amersfoort. Het schip, de kapellen en het koor volgen
// de BAG en de dakmetingen. De twee westtorens hebben elk een eigen bouwvorm.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-ansfriduskerk-amersfoort';
const origin=[153992,461731];
const angle=-14.4*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=21.54;
const base=-.56;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,z(47)));
}
const nave=roofed([
  [-17.13,-3.93],[-11.47,-3.97],[.75,-3.83],[2.46,-3.82],[5.40,-4.04],[10.23,-4.16],
  [10.11,7.05],[8.95,7.39],[5.37,7.15],[.69,6.83],[-11.49,6.83],[-17.13,3.98],
],[[ -.013,1.268,41.629],[.008,-1.271,45.367]]);
const northAisle=roofed([
  [-12.12,9.52],[-11.52,6.73],[.72,6.72],[.73,14.33],[-.27,14.33],
  [-.26,12.08],[-12.10,11.98],
],[[.006,-.621,38.99]]);
const southAisle=roofed([
  [-11.89,-3.88],[.88,-3.74],[.89,-11.65],[-.07,-11.65],[-.09,-9.34],
  [-11.70,-9.295],[-11.69,-8.70],[-12.33,-6.10],
],[[.003,.621,37.219]]);
const transept=roofed([
  [.86,-12.105],[10.54,-12.11],[10.43,-7.0],[10.25,-3.86],[10.10,7.10],
  [9.78,11.52],[9.72,14.38],[8.77,14.37],[8.75,15.35],[.67,15.32],[.68,14.33],
  [.48,14.32],[.65,7], [.70,-4], [.88,-11.63],
],[[1.428,.005,33.48],[-1.429,-.014,48.82]]);
const choir=roofed([
  [9.96,-4.11],[15.27,-4.04],[19.12,-3.12],[21.11,-.57],[21.08,3.82],[19.07,6.32],
  [17.28,6.71],[16.65,7.66],[10.03,7.74],[9.84,6.77],
],[[ -.037,1.262,39.70],[-.031,-1.274,43.565],[-1.32,-.902,65.344],[-1.186,.954,59.836]]);
const southChoir=roofed([
  [10.10,-4.0],[15.40,-3.75],[18.58,-4.91],[18.61,-6.97],[15.87,-8.2],
  [15.89,-8.73],[15.59,-8.73],[15.58,-9.18],[10.38,-9.2],
],[[ -.056,1.049,41.076],[-.012,-.637,30.672],[-1.027,.044,50.583]]);
const northChoir=roofed([
  [9.74,7.52],[16.64,7.61],[17.12,6.64],[18.19,7.08],[18.17,10.31],
  [15.81,11.34],[15.82,11.61],[9.77,11.51],
],[[ -.027,.766,27.795],[-.027,-1.087,44.321],[-.996,-.21,51.585]]);
const sacristy=roofed([
  [10.47,-9.14],[15.58,-8.99],[15.49,-17.00],[10.49,-17.00],
],[[ 1.081,.021,17.379],[-1.119,-.011,45.519],[-.006,1.47,53.013],[.016,-1.374,14.592]]);
const baptistry=roofed([
  [-11.47,-3.93],[-12.25,-6.13],[-11.74,-8.90],[-13.49,-8.94],[-16.84,-8.79],
  [-18.37,-7.28],[-18.4,-4.89],[-17.08,-3.60],[-16.82,-3.45],
],[[.035,-1.057,27.448],[.048,.963,39.774],[1.202,.18,53.569]]);
const towerFoot=roofed([
  [-18.21,3.98],[-17.13,3.98],[-17.15,3.62],[-15.46,3.9],[-11.33,4.18],
  [-11.31,9.46],[-12.10,10.01],[-17.19,9.98],[-17.19,8.92],[-18.25,8.91],
],[[0,0,34.60]]);
const buttressCanopy=roofed(rect(-18.24,4.0,-16.77,8.90),[[.21,1.22,33.86],[.21,-1.28,50.01]]);
const lowerTower=prism([
  [-17.14,3.67],[-16.88,3.36],[-11.44,3.81],[-11.51,9.22],[-17.18,9.24],
  [-17.18,8.68],[-17.38,8.68],[-17.38,4.30],[-17.13,4.30],
],base,z(50.42));

// Four masonry gables close the corners of the square tower around its eight-sided spire.
function masonryGable(x1,y1,x2,y2,nx,ny,top) {
  const mx=(x1+x2)/2,my=(y1+y2)/2,depth=.68;
  return hull([
    [x1,y1,z(49.82)],[x2,y2,z(49.82)],[x1+nx*depth,y1+ny*depth,z(49.82)],
    [x2+nx*depth,y2+ny*depth,z(49.82)],[mx,my,z(top)],[mx+nx*depth,my+ny*depth,z(top)],
  ]);
}
const gables=[
  masonryGable(-17.16,4.33,-17.17,8.78,1,0,53.07),
  masonryGable(-11.49,4.03,-11.53,9.10,-1,0,53.07),
  masonryGable(-16.94,9.21,-11.62,9.21,0,-1,53.25),
  masonryGable(-16.80,3.49,-11.53,3.88,0,1,53.15),
];
function octagon(x,y,radius,phase=Math.PI/8) {
  return Array.from({length:8},(_,i)=>{
    const a=phase+i*Math.PI/4;
    return [x+radius*Math.cos(a),y+radius*Math.sin(a)];
  });
}
function taper(x,y,lowR,low,highR,high,phase=Math.PI/8) {
  return hull([...ring3(octagon(x,y,lowR,phase),z(low)),...ring3(octagon(x,y,highR,phase),z(high))]);
}
const towerX=-14.39,towerY=6.43,smallX=-16.61,smallY=-2.39;
const spireFoot=taper(towerX,towerY,2.77,50.22,2.35,55.55);
const spire=taper(towerX,towerY,2.35,55.51,.49,69.58);
const stairTower=prism(octagon(smallX,smallY,1.33,0),base,z(41.47));
const stairTrim=taper(smallX,smallY,1.30,41.15,1.42,41.45,0);
const stairSpire=taper(smallX,smallY,1.39,41.43,.49,49.12,0);
const portalFeet=prism(rect(-17.60,.19,-16.77,2.56),base,z(24.79));

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
function pointed(at,u,width,sill,knee,tip,depth) {
  const outline=[[-width/2,sill],[width/2,sill],[width/2,knee],[0,tip],[-width/2,knee]];
  const ramp=(depth+.36)*.65;
  const row=(d,h)=>outline.map(([x,nap],i)=>[...at(x+u,d),z(nap+(i>=2?h:0))]);
  return hull([...row(-depth,-ramp),...row(.36,ramp)]);
}
const west=face(-17.13,1.23,-1,0);
const indentations=[
  pointed(west,0,2.10,24.88,27.48,28.65,.80),
  pointed(west,0,1.13,29.3,36.16,37.42,.61),
  ...[-1.97,1.83].map(u=>pointed(west,u,1.08,29.3,35.00,36.15,.59)),
  ...[-1.53,.03,1.57].map(u=>pointed(west,u,.96,38.30,40.5,41.31,.41)),
  pointed(face(-18.25,6.35,-1,0),0,1.06,29.0,33.72,34.96,.47),
  ...[[-18.39,-6.12,-1,0],[-17.55,-8.06,-.70,-.71],[-16.18,-8.84,-.09,-.996]].map(([x,y,nx,ny])=>
    pointed(face(x,y,nx,ny),0,1.03,25.25,28.12,29.23,.54)),
  ...[-9.68,-6.06,-2.40].flatMap(x=>[
    pointed(face(x,-9.34,0,-1),0,1.35,25.50,29.26,30.50,.54),
    pointed(face(x,12.0,0,1),0,1.35,25.24,29.23,30.55,.50),
    pointed(face(x,-3.96,0,-1),0,.97,34.57,35.86,36.75,.41),
    pointed(face(x,6.83,0,1),0,.97,34.56,35.82,36.74,.40),
  ]),
  ...[-.99,1.02].flatMap(u=>[
    pointed(face(5.35,15.32,0,1),u,1.37,26.35,34.82,36.23,.57),
    pointed(face(5.42,-12.11,0,-1),u,1.39,26.56,34.82,36.32,.56),
  ]),
  ...[[21.10,1.64,1,0],[20.08,5.08,.78,.62],[20.11,-1.78,.78,-.62]].map(([x,y,nx,ny])=>
    pointed(face(x,y,nx,ny),0,1.27,25.28,32.0,33.44,.55)),
];
const louvreFaces=[
  face(-17.18,6.43,-1,0),face(-14.35,9.23,0,1),face(-11.49,6.44,1,0),
  face(-14.55,3.61,.07,-.9975),
];
for(const wall of louvreFaces) {
  for(const u of [-1.34,.04,1.42]) indentations.push(pointed(wall,u,1.03,43.08,47.79,49.15,.62));
}
for(const a of [Math.PI,0,-Math.PI/2]) {
  const nx=Math.cos(a),ny=Math.sin(a);
  const wall=face(smallX+1.23*nx,smallY+1.23*ny,nx,ny);
  indentations.push(pointed(wall,0,.91,38.62,40.11,40.63,.37));
}
const supports=[
  [-11.88,11.91,0,1,30.0,.62],[-6.43,11.91,0,1,30.1,.69],[-2.25,11.97,0,1,29.8,.60],
  [-7.93,-9.19,0,-1,30.25,.42],[-3.70,-9.2,0,-1,29.96,.42],
  [1.01,14.39,0,1,34.62,.92],[8.46,14.39,0,1,35.08,.94],
  [1.33,-11.85,0,-1,34.55,.52],[10.00,-11.94,0,-1,34.41,.56],
  [19.10,6.11,.50,.866,33.05,.51],[19.12,-2.94,.52,-.854,33.12,.51],
];
function buttress(x,y,nx,ny,height,projection) {
  const at=face(x,y,nx,ny);
  const strip=(d,h)=>ring3([at(-.47,d),at(.47,d)],z(h));
  return hull([...strip(-.25,groundNap+base),...strip(projection,groundNap+base),
    ...strip(projection,height-1.10),...strip(-.21,height)]);
}

const building=union([
  nave,northAisle,southAisle,transept,choir,northChoir,southChoir,sacristy,baptistry,
  towerFoot,buttressCanopy,lowerTower,...gables,spireFoot,spire,stairTower,stairTrim,stairSpire,
  portalFeet,...supports.map(values=>buttress(...values)),
]);
const church=indentations.reduce((mesh,cut)=>mesh.subtract(cut),building);
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Sint Ansfriduskerk (Amersfoort)',origin,xAxis,groundOffsetMetres:-.05,
    groundSamplePoints:[[-19.30,-.12],[-20.39,2.33],[-19.39,11.88],[-16.12,12.18],
      [-7.49,14.21],[-3.95,14.24],[-2.50,16.32],[-.16,17.51],[3.38,17.51],[6.92,17.52],
      [10.45,17.55],[11.91,15.46],[13.75,13.77],[17.29,13.83],[19.56,12.09],[20.38,9.08],
      [22.05,6.13],[23.29,3.02],[23.32,-.51],[21.65,-3.47],[20.81,-6.71],[19.15,-9.15],
      [17.75,-11.64],[17.71,-15.18],[17.67,-18.71],[14.65,-19.2],[11.11,-19.2],[8.27,-18.55],
      [5.47,-14.32],[1.93,-14.32],[-2.42,-11.55],[-5.95,-11.54],[-9.49,-11.52],
      [-19.17,-9.59],[-20.58,-6.64]],
    replacesBuildings:['NL.IMBAG.Pand.0307100000333773'],
  },
  title:'Sint Ansfriduskerk in Amersfoort',
});
