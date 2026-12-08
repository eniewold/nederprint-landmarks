import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='lokhorstkerk-leiden';
const origin=[93453,463721];
const angle=24.77*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.48;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(20)));
}

const churchPlan=[
  [10.316,9.242],[-9.004,9.226],[-9.239,-6.360],[-3.713,-6.326],[-3.825,-11.011],
  [3.380,-10.745],[3.320,-5.981],[4.401,-5.951],[4.294,-8.558],[7.626,-8.629],
  [9.580,-8.855],[9.699,-5.920],[9.668,-5.805],[9.754,-4.687],
];
const frontPlan=[
  [10.257,7.790],[9.754,-4.687],[12.876,-4.653],[12.698,-7.502],[18.683,-7.937],
  [19.061,-1.032],[19.307,-.979],[19.820,7.320],[19.675,7.387],[20.264,13.490],
  [14.628,13.892],[14.108,7.794],
];
const sidePlan=[[12.698,-7.502],[12.658,-6.293],[9.699,-5.920],[9.580,-8.855],[12.634,-9.211]];
const churchCrop=prism(churchPlan,base,relative(20));
const frontCrop=prism(frontPlan,base,relative(20));

// Beide parallelle daken van de zaal volgen afzonderlijk de in AHN gemeten hellingen.
const naveRoofs=[
  roofed(rect(-9.45,-1.02,10.36,9.30),[[-.030,1.323,10.082],[.028,-1.317,21.287]]),
  roofed(rect(-9.46,-6.53,10.28,-.48),[[-.040,1.509,18.760],[.050,-1.577,8.659]]),
  roofed(rect(-4.10,-11.17,3.54,-6.12),[[-.017,.472,12.487]]),
  roofed(rect(4.21,-8.92,7.92,-5.74),[[-.003,.591,8.646]]),
  roofed(rect(7.50,-9.11,9.94,-5.74),[[.056,.456,8.632]]),
].map(mesh=>mesh.intersect(churchCrop));

const frontRoofs=[
  roofed(rect(12.49,-8.20,20.45,14.01),[
    [1.106,-.070,-8.799],[-1.076,.073,27.073],[.068,1.222,14.673],[-.071,-1.223,24.390],
  ]),
  roofed(rect(9.60,-4.86,14.20,-2.14),[[.034,.027,4.628]]),
  roofed(rect(9.70,-2.65,14.41,5.08),[[.031,-.011,4.062]]),
  roofed(rect(9.87,4.76,14.65,8.06),[[.001,.285,2.712]]),
].map(mesh=>mesh.intersect(frontCrop));

const porch=roofed(sidePlan,[[.046,.430,8.492]]);
const connectors=[
  roofed([[9.42,-4.74],[13.07,-4.58],[13.32,7.72],[9.98,7.87]],[[0,0,4.14]]),
  roofed([[9.52,-8.77],[12.74,-9.13],[12.81,-6.37],[9.58,-5.94]],[[.046,.430,8.43]]),
  roofed([[12.31,-7.54],[13.08,-7.63],[13.23,-6.29],[12.26,-6.24]],[[0,0,5.23]]),
];
const chimney=prism(rect(-.04,3.79,.93,4.76),relative(13.55),relative(17.31));
const dormers=[
  roofed(rect(17.59,-3.90,18.71,-2.56),[[-.19,0,11.06]]),
  roofed(rect(18.14,8.19,19.22,9.65),[[-.22,0,12.44]]),
];

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,shape,depth,top) {
  const inner=shape.map(([w,h])=>[w,top(h)?h-depth*2.00:h]);
  const outer=shape.map(([w,h])=>[w,top(h)?h+.67:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.49)]);
}

function lintel(point,normal,width,sill,head,depth) {
  return cut(point,normal,rect(-width/2,sill,width/2,head),depth,h=>h>sill+.02);
}

function arch(point,normal,width,sill,head,rise,depth) {
  const r=width/2,spring=head-rise;
  const shape=[[-r,sill],[r,sill]];
  for(let i=0;i<=10;i++) {
    const a=Math.PI*i/10;
    shape.push([r*Math.cos(a),spring+rise*Math.sin(a)]);
  }
  return cut(point,normal,shape,depth,h=>h>sill+.02);
}

function molding(point,normal,shape,depth,sill) {
  return hull([
    ...facePoints(point,normal,shape,-.18),
    ...facePoints(point,normal,shape.map(([w,h])=>[w,h===sill?h+1.6*(depth+.18):h]),depth),
  ]);
}

const facade=[.9981,-.0614];
const middle=[19.565,3.18];
const cuts=[
  arch(middle,facade,1.35,1.68,5.37,.56,.47),
  cut([19.80,3.18],facade,circle([0,7.17],.37,16),.24,h=>h>=7.17),
  lintel([18.82,-5.40],[.999,-.055],1.02,2.52,5.21,.40),
  lintel([18.98,-2.49],[.999,-.055],1.04,2.52,5.25,.40),
  lintel([19.395,.45],facade,1.03,2.52,5.32,.41),
  lintel([19.721,5.72],facade,1.03,2.52,5.32,.41),
  lintel([19.812,8.81],[.996,-.096],1.02,2.52,5.30,.40),
  lintel([20.068,11.46],[.996,-.096],1.06,2.52,5.29,.40),
];
for (const y of [1.77,3.98,6.33]) {
  cuts.push(arch([-9.16,y],[-1,.015],1.33,4.18,8.68,.78,.39));
}
for (const y of [-5.10,-3.03,-.94]) {
  cuts.push(arch([-9.17,y],[-1,.015],1.14,4.25,8.41,.63,.36));
}
const trim=[
  molding(middle,facade,[[-4.17,5.81],[4.17,5.81],[4.17,6.60],[-4.17,6.60]],.225,5.81),
  molding(middle,facade,[[-2.23,6.18],[2.23,6.18],[0,8.13]],.215,6.18),
  molding([18.86,-4.44],[.999,-.055],[[-3.35,5.69],[3.35,5.69],[3.35,6.43],[-3.35,6.43]],.20,5.69),
  molding([19.97,10.46],[.996,-.096],[[-2.77,5.90],[2.77,5.90],[2.77,6.66],[-2.77,6.66]],.20,5.90),
];

// Maak bij de overgang naar float32 alleen bruikbare driehoeken aan.
function weldExportSolid(solid) {
  const mesh = solid.getMesh();
  const vertices = [];
  const vertexIndices = new Map();
  const remap = [];
  for (let i=0;i<mesh.vertProperties.length;i+=mesh.numProp) {
    const point = [0,1,2].map(axis => Math.round(mesh.vertProperties[i+axis]*1e5)/1e5);
    const key = point.join(',');
    if (!vertexIndices.has(key)) {
      vertexIndices.set(key,vertices.length/3);
      vertices.push(...point);
    }
    remap.push(vertexIndices.get(key));
  }
  const triangles = [];
  for (let i=0;i<mesh.triVerts.length;i+=3) {
    const ids = Array.from(mesh.triVerts.subarray(i,i+3),index => remap[index]);
    if (new Set(ids).size === 3) triangles.push(...ids);
  }
  return new Manifold(new mesh.constructor({
    numProp:3,vertProperties:Float32Array.from(vertices),triVerts:Uint32Array.from(triangles),
  }));
}








const solid=union([...naveRoofs,...frontRoofs,porch,...connectors,chimney,...dormers,...trim])
  .subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
// Het open lichthof blijft behouden en geeft de gesloten schaal genus 1.
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==1) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Lokhorstkerk (Leiden)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11.12,-6.48],[-11.27,-3.71],[-11.12,-.79],[-11.08,2.35],[-11.01,5.53],
    [-8.41,-8.69],[-6.58,-8.72],[-5.58,-10.33],[-3.05,-12.65],[-.06,-12.72],
    [2.77,-12.28],[5.00,-10.25],[8.02,-10.44],[11.17,-10.82],[14.23,-9.73],
    [17.36,-9.72],[20.20,-9.38],[20.61,-6.28],[21.21,-3.31],[21.56,-.11],
    [21.72,2.96],[22.09,6.01],[22.14,9.12],[22.44,12.20]],
  replacesBuildings:['NL.IMBAG.Pand.0546100000048153','NL.IMBAG.Pand.0546100000040810',
    'NL.IMBAG.Pand.0546100000048190'],
  description:'Doopsgezinde schuilkerk met twee parallelle zadeldaken, verscholen achter een lage dwarse voorbouw in neoklassieke stijl.',
  realWorld:{address:'Pieterskerkstraat 1 (1a), Leiden',construction:1638,extension:1648,
    streetFacade:1823,renovation:'1859–1860',architectRenovation:'J.W. Schaap',
    monument:'rijksmonument 25465',groundNapM:groundNap,highRidgeNapM:15.71,lowRidgeNapM:13.86,
    streetRidgeNapM:9.41,highestAHNNapM:17.301},
  sources:['https://www.monumenten.nl/monument/25465',
    'https://sleutelstad.nl/wp-content/uploads/2021/10/21.0465-Bijlage-Collegevoorstel-de-conceptnota-Leids-religieus-erfgoed_-kaders-voor-de-toekomst-d.d.-5-okt.-2021-vaststellen-voor-inspraak.pdf#page=120',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000048153',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000040810',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000048190',
    'https://www.ahn.nl/ahn-viewer'],
}});
