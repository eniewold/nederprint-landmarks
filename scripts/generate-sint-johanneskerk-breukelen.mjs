// Sint Johannes de Doper in Breukelen. Doorlopende kap van de pseudobasiliek,
// twee dwarstraveeën, polygonale koorsluiting en westtoren met hoektorentjes.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-johanneskerk-breukelen';
const origin=[128672,465088];
const angle=-.65*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.97;
const base=-.52;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,z(33)));
}
const hall=roofed([
  [-19.76,-11.23],[27.36,-11.28],[27.38,-6.84],[29.59,-6.84],[29.63,2.38],
  [27.20,3.83],[27.16,6.80],[-19.76,6.82],
],[[.001,1.095,21.426],[-.001,-1.092,16.506],[-.816,-.656,40.006],[-.741,.729,41.019]]);
const choir=roofed([
  [26.91,-6.74],[29.71,-6.84],[32.65,-3.84],[32.65,-.59],[29.54,2.31],[27.14,3.75],
],[[.001,1.095,21.426],[-.001,-1.092,16.506],[-.816,-.656,40.006],[-.741,.729,41.019]]);
const southTransept=roofed([
  [11.94,-4.13],[23.10,-4.09],[23.04,-10.51],[22.10,-10.71],[22.12,-11.49],
  [17.71,-11.42],[12.89,-11.63],[12.86,-10.76],[11.94,-10.72],
],[[1.083,-.02,-.009],[-1.08,-.004,37.803]]);
const northTransept=roofed([
  [12.0,-1.08],[22.3,-1.08],[22.11,7.14],[21.53,7.90],[12.86,7.82],[12.86,6.69],[12.0,6.76],
],[[1.098,.019,-.16],[-1.08,-.004,37.801]]);
const southTravee=roofed(rect(-7.20,-11.26,-1.46,-5.51),[[1.617,-.021,20.611],[-1.718,-.034,6.33]]);
const northTravee=roofed(rect(-7.14,1.32,-1.36,6.82),[[1.688,.019,21.074],[-1.718,.04,6.463]]);
const northWestRoom=roofed(rect(-19.75,6.66,-16.29,9.64),[
  [1.696,-.126,41.14],[-1.798,-.21,-21.063],[.084,-2.02,27.622],
]);
const northAnnex=roofed([
  [20.50,7.64],[21.97,6.95],[22.09,6.61],[26.72,6.65],[27.14,6.53],
  [27.16,6.38],[29.52,6.35],[29.52,12.17],[20.50,12.17],
],[[.001,1.055,-.106],[-.001,-1.068,19.633],[-.79,.04,29.24],[0,0,9.68]]);
const northLink=roofed([
  [26.87,3.83],[29.52,2.34],[29.52,6.54],[26.85,6.54],
],[[-.346,.005,15.29]]);
const northPorch=roofed(rect(20.50,8.05,22.53,12.16),[[.218,0,-1.325]]);
const northEntrance=roofed([
  [12.37,6.55],[21.39,6.55],[21.54,7.90],[18.58,7.83],[18.58,8.45],
  [18.99,8.45],[18.99,8.77],[15.96,8.77],[15.96,8.45],[16.4,8.45],[16.4,7.79],[12.86,7.88],
],[[-.008,-1.434,15.649]]);
const southEntrance=roofed([
  [12.89,-11.01],[22.1,-10.88],[22.1,-12.47],[21.58,-12.47],[21.58,-12.25],[18.56,-12.25],
  [18.56,-12.92],[18.99,-12.92],[18.99,-13.25],[15.96,-13.25],[15.96,-12.92],
  [16.4,-12.92],[16.4,-12.25],[13.42,-12.25],[13.42,-12.47],[12.89,-12.47],
],[[.014,1.559,23.216]]);
const southPortico=roofed(rect(16.0,-13.22,18.97,-11.54),[
  [1.448,-.2,-21.625],[-1.47,-.15,30.66],
]);

function polygon(x,y,radius,n,phase=Math.PI/8) {
  return Array.from({length:n},(_,i)=>{
    const a=phase+i*2*Math.PI/n;
    return [x+radius*Math.cos(a),y+radius*Math.sin(a)];
  });
}
function taper(x,y,lowR,low,highR,high,n=8,phase=Math.PI/8) {
  return hull([...ring3(polygon(x,y,lowR,n,phase),z(low)),
    ...ring3(polygon(x,y,highR,n,phase),z(high))]);
}
const towerX=-19.64,towerY=-2.22;
const tower=prism(rect(-22.78,-5.30,-16.42,.90),base,z(28.73));
const topBand=taper(towerX,towerY,3.02,28.30,3.34,28.85);
const spireFoot=taper(towerX,towerY,3.31,28.82,2.77,32.12);
const spire=taper(towerX,towerY,2.76,32.08,.49,50.35);
function cornerTower(x,y) {
  const shaft=prism(polygon(x,y,.91,8),z(23.41),z(29.67));
  const top=taper(x,y,.90,29.61,.49,36.55);
  return union([shaft,top]);
}
const corners=[-1,1].flatMap(a=>[-1,1].map(b=>cornerTower(towerX+a*2.21,towerY+b*2.21)));
const topGables=[
  roofed(rect(-22.73,-3.88,-22.11,-.60),[[0,1.59,35.42],[0,-1.59,28.37]]),
  roofed(rect(-17.19,-3.86,-16.45,-.58),[[0,1.59,35.42],[0,-1.59,28.37]]),
  roofed(rect(-21.29,.19,-17.98,.86),[[1.59,0,63.14],[-1.59,0,.68]]),
  roofed(rect(-21.28,-5.26,-17.98,-4.57),[[1.59,0,63.14],[-1.59,0,.68]]),
];

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
function opening(at,u,width,sill,knee,tip,depth) {
  const edges=[[-width/2,sill],[width/2,sill],[width/2,knee],[0,tip],[-width/2,knee]];
  const rise=(depth+.36)*.65;
  const row=(d,h)=>edges.map(([x,nap],i)=>[...at(x+u,d),z(nap+(i>=2?h:0))]);
  return hull([...row(-depth,-rise),...row(.36,rise)]);
}
function band(at,width,height,projection) {
  const row=(d,h)=>ring3([at(-width/2,d),at(width/2,d)],z(h));
  return hull([...row(-.19,height-.61),...row(projection,height),
    ...row(projection,height+.09),...row(-.19,height+.25)]);
}
const west=face(-22.78,-2.23,-1,0);
const belfryFaces=[west,face(-19.64,.90,0,1),face(-19.64,-5.30,0,-1),face(-16.42,-2.23,1,0)];
const mouldings=belfryFaces.flatMap(at=>[band(at,5.75,20.13,.19),band(at,5.75,27.90,.20)]);
const towerFeet=[
  [-22.76,-4.81,-1,0,23.50,.64],[-22.77,.34,-1,0,23.80,.64],
  [-21.99,-5.29,0,-1,23.41,.84],[-16.87,-5.28,0,-1,23.44,.68],
  [-21.99,.89,0,1,23.43,.93],[-16.86,.88,0,1,23.44,.75],
];
const aisleButtresses=[-16.53,-11.56,-6.66,-1.74,3.11,8.06,27.12].map(x=>
  [x,-11.21,0,-1,8.78,.98]);
const northButtresses=[-11.58,-6.67,-1.78,3.11,8.03].map(x=>[x,6.76,0,1,8.75,1.04]);
const cornersButtresses=[
  [12.99,-11.47,0,-1,12.95,.99],[21.94,-11.46,0,-1,13.07,.99],
  [12.98,7.69,0,1,12.77,.54],[21.96,7.05,.7,.714,12.88,.89],
  [32.44,-3.94,.97,-.24,11.67,.96],[32.49,-.40,.97,.24,11.67,.96],
  [29.86,-6.74,.35,-.937,11.10,.88],[29.65,2.17,.41,.913,11.10,.88],
];
function buttress(x,y,nx,ny,height,projection) {
  const at=face(x,y,nx,ny);
  const strip=(d,h)=>ring3([at(-.46,d),at(.46,d)],z(h));
  return hull([...strip(-.31,groundNap+base),...strip(projection,groundNap+base),
    ...strip(projection,height-1.6),...strip(-.24,height)]);
}
const recesses=[
  opening(west,0,2.34,1.34,4.84,5.94,.67),
  opening(west,0,2.78,7.00,14.02,16.42,.67),
  ...belfryFaces.flatMap(at=>[-1.42,0,1.42].map(u=>opening(at,u,.99,21.04,25.79,26.29,.57))),
  ...belfryFaces.flatMap(at=>[-1.58,1.58].map(u=>opening(at,u,.93,17.04,18.44,19.26,.36))),
  ...[-13.96,-9.10,.51,5.43,10.64].flatMap(x=>[
    opening(face(x,6.82,0,1),0,1.75,2.94,6.12,8.08,.54),
    opening(face(x,-11.23,0,-1),0,1.75,2.91,6.09,8.12,.54),
  ]),
  opening(face(-4.25,6.82,0,1),0,2.23,3.04,9.08,11.09,.62),
  opening(face(-4.25,-11.26,0,-1),0,2.22,3.04,9.03,11.12,.61),
  opening(face(17.50,7.81,0,1),0,2.82,6.62,13.09,15.12,.62),
  opening(face(17.53,-11.54,0,-1),0,2.83,6.72,13.17,15.23,.62),
  opening(face(32.65,-2.17,1,0),0,1.92,4.04,10.59,12.32,.56),
  opening(face(31.29,-5.37,.710,-.704),0,1.50,4.08,10.37,12.15,.52),
  opening(face(31.25,.78,.70,.714),0,1.50,4.10,10.32,12.07,.52),
  ...[23.88,26.33,28.68].map(x=>opening(face(x,12.17,0,1),0,1.12,2.40,5.60,6.16,.41)),
];

const building=union([
  hall,choir,southTransept,northTransept,southTravee,northTravee,
  northWestRoom,northAnnex,northLink,northPorch,northEntrance,southEntrance,southPortico,
  tower,topBand,spireFoot,spire,...corners,...topGables,...mouldings,
  ...[...towerFeet,...aisleButtresses,...northButtresses,...cornersButtresses].map(values=>buttress(...values)),
]);
const church=recesses.reduce((mesh,cut)=>mesh.subtract(cut),building);
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Sint Johanneskerk (Breukelen)',origin,xAxis,groundOffsetMetres:-.05,
    groundSamplePoints:[[-25.53,-2.27],[-25.53,2.29],[-22.68,4.01],[-22.96,7.27],[-21.96,10.83],
      [-18.44,11.87],[-14.08,11.67],[-13.15,10.03],[-8.59,10.03],[-4.03,10.03],[.53,10.03],
      [5.09,10.03],[9.65,10.03],[12.0,10.24],[15.81,11.0],[18.3,13.07],[31.73,10.9],
      [31.73,6.34],[32.70,2.86],[35.38,.89],[35.08,-2.42],[35.13,-5.93],[33.13,-7.96],
      [30.58,-10.63],[29.60,-14.22],[25.29,-14.46],[22.93,-14.67],[14.58,-15.45],[10.80,-14.67],
      [8.46,-14.45],[3.90,-14.45],[-.66,-14.45],[-5.22,-14.45],[-9.77,-14.45],[-14.03,-14.14],
      [-16.90,-14.45],[-21.43,-14.42],[-22.94,-11.36],[-22.41,-8.27],[-25.53,-6.83]],
    replacesBuildings:['NL.IMBAG.Pand.0311100000006940'],
  },
  title:'Sint Johanneskerk in Breukelen',
});
