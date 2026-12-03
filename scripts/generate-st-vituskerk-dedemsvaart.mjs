// Sint Vituskerk aan de Langewijk, Dedemsvaart. Schip, zijbeuken, transept,
// koor en parochiezaal zijn opgebouwd uit BAG-contouren en AHN/3DBAG-vlakken.
// De ingesnoerde spitsen en geveldetails volgen AHN en buitenfoto's.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='st-vituskerk-dedemsvaart';
const origin=[227696,513721.8];
const angle=7.39*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=7.23;
const base=-.68;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,48));
}
const nave=roofed(rect(-24.13,-4.5,-7.76,2.25),[
  [-.003,1.688,23.083],[-.005,-1.734,19.112],
]);
const southAisle=roofed(rect(-24.07,-7.81,-7.53,-2.61),[[-.004,1.347,26.311],[0,0,17.49]]);
const northAisle=roofed(rect(-24.15,.11,-7.59,5.17),[[-.004,-1.447,23.619],[0,0,17.54]]);

function gableX(cx,ridge,slope) {
  return [[slope,0,ridge-slope*cx],[-slope,0,ridge+slope*cx]];
}
const aisleBays=[-21.75,-17.69,-13.60,-9.54];
const crossRoofs=[];
for(const cx of aisleBays) {
  crossRoofs.push(
    roofed(rect(cx-1.99,-7.79,cx+1.99,-2.64),[
      ...gableX(cx,19.40,1.68),[0,1.360,26.45],
    ]),
    roofed(rect(cx-1.99,.13,cx+1.99,5.16),[
      ...gableX(cx,19.43,1.70),[0,-1.522,23.99],
    ]),
  );
}
const crossingOutline=[
  [-7.80,-7.79],[-7.43,-8.84],[4.83,-8.84],[4.89,-7.78],
  [5.10,-7.78],[5.05,5.61],[4.32,6.14],[-7.54,6.14],[-7.74,5.11],
];
const crossing=roofed(crossingOutline,[[0,1.004,25.846],[0,-1.010,23.530]]);
const crossGables=[];
for(const [x,w,s,ridge] of [[-4.60,2.02,-1,21.52],[1.90,1.98,-1,21.54],[-4.68,2.19,1,21.33],[1.91,2.18,1,21.49]]) {
  const limits=s<0?[-8.84,-2.36]:[.30,6.14];
  crossGables.push(roofed(rect(x-w,limits[0],x+w,limits[1]),gableX(x,ridge,1.82)));
}
const choir=roofed(rect(4.83,-7.78,9.055,5.11),[
  [.049,-1.000,21.270],[.049,.997,23.585],
]);
const sacristy=roofed([
  [8.90,-5.015],[12.184,-5.015],[12.188,-.065],[13.17,-.065],[13.0,2.30],
  [9.18,2.28],[8.93,5.04],
],[[.056,-1.0,17.364],[.001,1.003,20.244]]);
const southPorch=roofed(rect(.55,-10.16,3.28,-8.63),[[0,.54,16.54]]);

// De lage parochiezaal en de ontsluiting vormen één BAG-footprint met de kerk.
const link=roofed([
  [.60,6.01],[3.60,6.00],[4.24,8.48],[6.02,8.63],[5.70,15.17],
  [4.06,15.15],[4.10,15.00],[1.49,15.01],[1.45,8.20],[.59,8.20],
],[[0,.001,10.43]]);
const westernAnnex=roofed([
  [3.51,5.95],[5.05,4.96],[8.98,4.94],[8.95,2.18],[12.86,1.78],[14.16,1.64],
  [15.80,3.12],[15.63,8.55],[5.69,8.82],[4.20,8.82],
],[[.048,-.005,11.099]]);
const rearLink=roofed([
  [12.83,2.02],[13.19,-.061],[18.75,-.060],[18.79,3.80],[17.22,3.96],[15.51,8.61],
  [14.93,8.61],[15.73,3.24],[14.05,1.80],
],[[-.007,0,10.381]]);
const eastPavilion=roofed(rect(15.56,3.79,24.13,8.48),[
  [.742,.025,.017],[-.733,.024,28.935],
]);
const flatLink=roofed([
  [5.63,8.42],[22.655,8.19],[22.655,15.22],[4.11,15.37],
],[[0,0,10.10]]);
const parishHall=roofed(rect(4.15,14.99,24.15,24.97),[[0,-.002,11.341]]);

const towerOutline=[
  [-27.66,-3.31],[-24.92,-3.32],[-23.44,-2.97],[-23.40,.53],[-24.03,1.04],
  [-25.16,.71],[-27.69,.71],
];
const shaft=prism(towerOutline,base,z(25.65));
const oct=(cx,cy,r)=>Array.from({length:8},(_,i)=>{
  const t=(2*i+1)*Math.PI/8;
  return [cx+r*Math.cos(t),cy+r*Math.sin(t)];
});
const roofBoot=rect(-27.70,-3.34,-23.49,.89);
const spireShoulder=oct(-25.62,-1.03,1.78);
const towerSpireBase=hull([...ring3(rect(-27.56,-2.93,-23.53,.50),z(24.69)),
  ...ring3(roofBoot,z(25.46)),...ring3(spireShoulder,z(28.05))]);
const spirePoint=[-25.82,-.76,z(37.13)];
const spire=hull([...ring3(spireShoulder,z(28.025)),spirePoint]);
const stairOutline=[
  [-25.63,-3.20],[-25.63,-4.34],[-25.10,-4.85],[-24.03,-4.86],
  [-23.65,-4.37],[-23.64,-3.02],[-24.58,-2.69],
];
const stair=prism(stairOutline,base,z(16.74));
const stairRoof=hull([...ring3(stairOutline,z(16.70)),[-24.60,-3.78,z(18.14)]]);
const flècheCentre=[-1.40,-1.25];
const lantern=prism(oct(...flècheCentre,.82),z(23.13),z(26.56));
const flècheBoot=hull([...ring3(oct(...flècheCentre,.80),z(26.22)),...ring3(oct(...flècheCentre,.61),z(27.27))]);
const flèche=hull([...ring3(oct(...flècheCentre,.608),z(27.24)),[-1.42,-1.32,z(33.83)]]);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
const shift=(at,offset)=>(u,d)=>at(u+offset,d);
const narrowSouth=x=>face(x,-7.81,0,-1);
const narrowNorth=x=>face(x,5.17,0,1);
const broadSouth=x=>face(x,-8.84,0,-1);
const broadNorth=x=>face(x,6.14,0,1);
const west=face(-27.67,-1.29,-1,0);
const southTower=face(-25.92,-3.31,0,-1);
const northTower=face(-26.07,.71,0,1);
const eastTower=face(-23.41,-1.09,1,0);
function buttress(at,w,d,top) {
  const row=(distance,level,inset=0)=>{
    const a=w/2-inset;
    return ring3([at(-a,-.25),at(a,-.25),at(a,distance),at(-a,distance)],z(level));
  };
  return hull([...row(d,groundNap+base),...row(d,10.12),...row(d-.13,10.55)])
    .add(hull([...row(d-.14,10.44,.015),...row(d-.14,top-.69,.015),...row(.04,top,.09)]));
}
const buttresses=[];
for(const x of [-23.86,-19.58,-15.58,-11.59,-7.70]) {
  buttresses.push(buttress(narrowSouth(x),.90,.75,15.66),buttress(narrowNorth(x),.90,.77,15.89));
}
for(const x of [-7.27,-1.37,4.71]) {
  buttresses.push(buttress(broadSouth(x),.94,.76,17.15),buttress(broadNorth(x),.93,.77,17.37));
}
const trim=[];
function band(at,w,h,d) {
  const row=(d,h)=>ring3([at(-w/2,d),at(w/2,d)],z(h));
  return hull([...row(-.19,h-.46),...row(d,h),...row(d,h+.10),...row(-.19,h+.22)]);
}
for(const at of [west,southTower,northTower]) {
  trim.push(band(at,3.75,16.66,.14),band(at,3.75,21.00,.15),band(at,3.75,10.08,.15));
}
trim.push(band(narrowSouth(-15.9),16.01,15.58,.13),band(narrowNorth(-15.88),16.11,15.95,.13));

function arch(at,width,sill,shoulder,crown,depth,type='pointed') {
  const ridge=type==='pointed'?[
    [width/2,shoulder],[.36*width,shoulder+.42*(crown-shoulder)],
    [.19*width,shoulder+.76*(crown-shoulder)],[0,crown],
    [-.19*width,shoulder+.76*(crown-shoulder)],[-.36*width,shoulder+.42*(crown-shoulder)],
    [-width/2,shoulder],
  ]:Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),shoulder+(crown-shoulder)*Math.sin(a)];
  });
  const outline=[[-width/2,sill],[width/2,sill],...ridge];
  const row=(d,rise)=>outline.map(([u,h],i)=>[...at(u,d),z(h+(i>=2?rise:0))]);
  return hull([...row(-depth,-.63),...row(.38,.57)]);
}
function clock(at,width,h) {
  const row=(d,level)=>ring3([at(-width/2,d),at(width/2,d)],z(level));
  return hull([...row(-.24,h-width/2-.23),...row(.14,h-width/2+.24),
    ...row(-.24,h+width/2),...row(.14,h+width/2)]);
}
const clocks=[clock(west,1.61,20.42),clock(southTower,1.61,20.42),clock(northTower,1.61,20.42)];
const holes=[];
for(const x of aisleBays) {
  holes.push(arch(narrowSouth(x),1.48,10.17,13.50,14.76,.50),
    arch(narrowNorth(x),1.48,10.16,13.65,14.93,.50));
}
for(const [i,x] of [-4.60,1.90].entries()) {
  for(const at of [broadSouth(x),broadNorth(x)]) {
    holes.push(arch(at,1.72,10.09,14.03,15.76,.56),
      arch(at,.91,16.62,18.12,19.36,.41));
  }
}
for(const u of [6.43,7.63]) holes.push(arch(narrowSouth(u),.88,10.17,12.41,13.46,.41));
for(const [i,at] of [west,southTower,northTower,eastTower].entries()) {
  holes.push(arch(at,2.00,21.38,23.95,24.98,.43),
    arch(at,.83,21.98,23.53,24.52,.72,'rounded'));
  if(i<3) {
    for(const w of [-.90,.90]) holes.push(arch(shift(at,w),.56,17.09,18.42,19.30,.33));
    holes.push(arch(at,1.52,i===0?10.26:9.70,14.57,16.22,i===0?.55:.29));
  }
}
holes.push(arch(west,1.31,7.36,9.48,10.07,.60,'rounded'),
  arch(face(-25.39,-4.59,-.76,-.65),.49,10.13,13.01,13.56,.33));
for(const [x,y,nx,ny] of [
  [-1.40,-2.053,0,-1],[-1.40,-.447,0,1],[-2.202,-1.25,-1,0],[-.598,-1.25,1,0],
]) {
  holes.push(arch(face(x,y,nx,ny),.60,25.08,25.76,26.15,.29,'rounded'));
}
const roofCores=[];
for(const x of aisleBays) {
  roofCores.push(
    roofed(rect(x-.48,-7.28,x+.48,-6.21),gableX(x,17.47,1.32)),
    roofed(rect(x-.48,3.73,x+.48,4.75),gableX(x,17.69,1.32)),
  );
}

const church=union([nave,southAisle,northAisle,crossing,choir,sacristy,southPorch,link,
  westernAnnex,rearLink,eastPavilion,flatLink,parishHall,shaft,towerSpireBase,spire,
  stair,stairRoof,lantern,flècheBoot,flèche,...crossRoofs,...crossGables,...buttresses,
  ...trim,...clocks,...roofCores,
]).subtract(union(holes));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'St. Vituskerk (Dedemsvaart)',origin,xAxis,groundOffsetMetres:-.05,
    groundHeight:groundNap,
    groundSamplePoints:[[-29.2,-4],[-29.1,1.8],[-26.7,3.1],[-25.2,6.3],[-21.5,6.8],
      [-18,6.9],[-14,6.8],[-10,6.9],[-6,7.8],[-3,7.8],[-.6,8.0],[.2,13],[1.3,18.5],
      [3,22.0],[5.5,26.2],[11,26.3],[16,26.6],[22,26.4],[25.4,22.8],[25.5,17.5],
      [24.7,12.1],[25.2,6.3],[25.3,1.0],[25.9,-4],[23.5,-14.5],[17,-14.6],[11,-8.5],
      [7,-9.5],[4,-10.1],[1.5,-11.5],[-3.4,-10.2],[-7.2,-10.1],[-12,-9.8],
      [-16,-9.8],[-20.2,-9.8],[-24.2,-9.7]],
    replacesBuildings:['NL.IMBAG.Pand.0160100001389172'],
  },
  title:'St. Vituskerk in Dedemsvaart',
});
