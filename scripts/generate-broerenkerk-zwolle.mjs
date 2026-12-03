import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'broerenkerk-zwolle';
const origin = [203077,503144];
const angle = -2.82 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.50;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap-groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

// Twee parallelle hallenkappen. De noordbeuk loopt door in het koor.
const naveRidge = 28.25;
const navePlanes = [[.001,1.581,27.598],[-.001,-1.558,28.810]];
const nave = roofed([[-32.32,-5.70],[28.69,-5.69],[28.69,5.58],
  [-12.29,5.79],[-17.42,5.97],[-32.22,6.17]],navePlanes);
const westNaveGable = roofed([[-32.52,-5.56],[-31.93,-5.56],[-31.86,6.18],
  [-32.40,6.18]],navePlanes.map(([a,b,c])=>[a,b,c+.17]));
const aisleRidge = 25.30;
const southPlanes = [[-.001,1.631,39.940],[.005,-1.586,11.132]];
const southAisle = roofed([[-32.51,-12.88],[8.83,-12.86],[8.79,-4.74],
  [-32.36,-4.74]],southPlanes);
const westSouthGable = roofed(rect(-32.68,-12.88,-32.20,-4.74),
  southPlanes.map(([a,b,c])=>[a,b,c+.09]));
const eastSouthGable = roofed(rect(8.42,-12.85,8.94,-4.77),
  southPlanes.map(([a,b,c])=>[a,b,c+.18]));
const roofValley = roofed(rect(-32.34,-5.82,8.86,-4.68),[[-.001,.001,19.81]]);

const choirOutline = [[27.91,-5.69],[28.83,-5.69],[29.96,-5.09],[32.43,-2.70],
  [32.68,-1.61],[32.65,2.01],[32.42,3.10],[29.99,5.56],[27.91,5.56]];
const choir = roofed(choirOutline,[...navePlanes,[-1.402,1.332,67.89],
  [-2.188,-.033,90.68],[-1.356,-1.342,67.24]]);

// De noordgang en kleine dwarsvleugel eindigen op de BAG-naad met het klooster.
const westCloister = roofed([[-32.20,5.79],[-17.39,5.76],[-17.41,9.73],
  [-23.53,9.71],[-23.56,11.01],[-24.55,11.01],[-24.54,9.78],[-32.19,9.73]],
  [[.001,-.934,20.80]]);
const northProjection = roofed([[-17.40,5.87],[-12.28,5.82],[-12.31,9.83],
  [-10.31,9.83],[-10.33,14.64],[-17.45,14.54]],[
  [1.714,.015,44.50],[-1.719,.005,-2.59],
]);

// De boekhandelaanbouw uit 2013 omvat twee topgevels en twee lagere tussenstukken.
const shopLink = roofed(rect(8.78,-11.72,13.69,-5.65),[[-.011,.016,13.10]]);
const shopGableWest = roofed([[13.30,-12.87],[19.25,-12.83],[19.25,-11.04],
  [19.63,-11.03],[19.63,-5.66],[13.31,-5.66]],[
  [1.726,-.006,-12.96],[-1.713,.004,43.33],
]);
const shopMiddle = roofed(rect(19.22,-11.02,24.62,-5.65),[[.003,.029,9.85]]);
const shopGableEast = roofed([[24.42,-9.17],[30.07,-9.12],[29.98,-8.77],
  [29.96,-7.12],[29.55,-7.33],[29.21,-5.50],[28.83,-5.61],[24.43,-5.65]],[
  [1.714,.024,-31.92],[-1.726,-.016,61.17],
]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function edgeFace(a,b) {
  const dx=b[0]-a[0],dy=b[1]-a[1];
  const len=Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/len,-dx/len);
}
function pier(project,width,reach,shoulder,head) {
  const section=(half,front)=>[project(-half,-.26),project(half,-.26),
    project(half,front),project(-half,front)];
  return union([
    loft([[section(width/2,reach),floor],[section(width/2,reach),shoulder],
      [section(width*.48,reach*.69),shoulder+.50]]),
    loft([[section(width*.48,reach*.69),shoulder+.42],[section(width*.47,reach*.69),head-.62],
      [section(width*.46,-.08),head]]),
  ]);
}

const s = Math.SQRT1_2;
const navePiers = [
  ...[-25.79,-20.20,-14.45,-8.74,-3.05,2.98].map(x=>
    pier(face(x,-12.87,0,-1),1.10,1.48,10.06,17.90)),
  pier(face(-32.41,-12.63,-s,-s),1.18,1.48,10.03,18.33),
  pier(face(-32.45,-5.10,-1,0),1.13,.97,10.08,19.13),
  pier(face(-32.28,5.72,-1,0),1.08,.96,10.25,18.96),
  pier(face(8.72,-12.17,s,-s),1.16,1.31,10.12,18.86),
];
const choirPiers = [
  ...[13.73,19.09,24.39].map(x=>pier(face(x,-5.69,0,-1),1.11,1.53,11.45,19.35)),
  pier(face(29.48,-5.49,.38,-.925),1.20,1.57,11.31,19.66),
  pier(face(32.43,-2.52,.887,-.46),1.17,1.55,11.25,19.61),
  pier(face(32.42,2.81,.864,.502),1.15,1.57,11.28,19.68),
];

function recess(project,profile,depth,extent=.56) {
  return hull([-depth,extent].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}
function window(project,width,sill,head,depth) {
  const h=width/2;
  return recess(project,[[-h,sill],[h,sill],[h,head],[-h,head]],depth);
}
function arch(project,width,sill,spring,head,depth,pointed=true,extent=.56) {
  const h=width/2;
  const r=head-spring;
  const flank=pointed?.49:.65;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.88*h,spring+flank*r],
    [.50*h,spring+.84*r],[0,head],[-.50*h,spring+.84*r],[-.88*h,spring+flank*r],
    [-h,spring]],depth,extent);
}
const west = face(-32.51,.39,-1,0);
const westLow = face(-32.68,-9.04,-1,0);
const eastLow = face(8.94,-9.06,1,0);

const cuts = [
  arch(west,3.10,7.63,15.95,19.13,.77),
  arch(west,1.03,22.72,24.29,25.08,.34),
  arch(westLow,2.75,7.48,14.98,17.26,.66),
  arch(westLow,1.49,2.93,4.19,5.28,.65),
  arch(westLow,.92,20.59,21.87,22.73,.32),
  arch(eastLow,2.56,7.90,15.58,18.22,.75),
  arch(eastLow,1.04,21.19,22.79,23.48,.46),
  ...[-29.12,-23.02,-17.35,-11.62,-5.87,-.08,5.78].map((x,i)=>
    arch(face(x,-12.87,0,-1),2.52,i===6?7.22:5.72,14.71,17.34,.73)),
  arch(face(5.78,-12.87,0,-1),2.25,3.11,5.07,6.43,.76),
  ...[11.45,16.39,21.70,27.58].map((x,i)=>
    arch(face(x,-5.69,0,-1),2.63,i===0?8.21:7.01,16.29,18.97,.78)),
  ...[
    edgeFace(choirOutline[2],choirOutline[3]),face(32.68,.22,1,0),
    edgeFace(choirOutline[6],choirOutline[7]),
  ].map(project=>arch(project,2.50,8.72,16.89,19.18,.78)),
  ...[-29.36,-25.72,-21.37,-18.54].map(x=>
    arch(face(x,9.74,0,1),1.41,3.17,5.27,6.16,.47,false)),
  ...[10.44,12.41].flatMap(x=>
    [[4.39,6.51],[7.81,10.06],[10.78,12.02]]
      .map(([sill,head])=>window(face(x,-11.72,0,-1),.98,sill,head,.43))),
  ...[14.97,17.64].flatMap(x=>
    [[4.38,6.57],[7.90,10.26]].map(([sill,head])=>
      window(face(x,-12.86,0,-1),1.09,sill,head,.45))),
  window(face(16.34,-12.86,0,-1),1.05,11.31,13.25,.42),
  ...[20.75,23.21].map(x=>window(face(x,-11.01,0,-1),.99,5.07,7.83,.41)),
  ...[26.0,28.42].map(x=>window(face(x,-9.13,0,-1),1.05,4.23,6.70,.41)),
  window(face(27.14,-9.14,0,-1),1.04,10.01,11.85,.44),
];

const entranceStep = box(4.62,-13.32,base,6.99,-12.70,z(2.87));
const blank = union([nave,westNaveGable,southAisle,westSouthGable,eastSouthGable,
  roofValley,choir,westCloister,northProjection,shopLink,shopGableWest,shopMiddle,
  shopGableEast,...navePiers,...choirPiers,entranceStep]);
const landmark = blank.subtract(union(cuts));
const parts=landmark.decompose();
if(landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:parts.map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(landmark,base);
if(unsupported.length) throw Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Broerenkerk (Zwolle)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-35.11,-13.91],[-35.07,-10.97],[-34.02,-8.52],
      [-34.89,-4.30],[-34.03,-.87],[-33.91,2.56],[-34.20,6.78],[-33.31,10.98],
      [-30.41,10.96],[-26.25,10.98],[-24.11,12.13],[-22.12,10.81],[-18.81,10.92],
      [35.34,3.53],[34.34,5.23],[33.62,6.62],[35.45,-.04],[35.57,-3.39],
      [32.79,-5.83],[31.27,-9.95],[28.33,-10.38],[25.55,-11.84],[22.08,-12.08],
      [20.05,-13.53],[16.36,-14.01],[12.79,-13.75],[10.10,-14.91],[7.84,-14.03],
      [5.69,-14.13],[2.99,-15.25],[.38,-14.03],[-3.14,-15.29],[-6.10,-14.11],
      [-8.71,-15.31],[-11.47,-14.11],[-14.50,-15.30],[-17.27,-14.16],
      [-20.25,-15.34],[-22.73,-14.11],[-25.86,-15.26],[-29.04,-14.09],[-31.20,-14.22]],
    replacesBuildings:['NL.IMBAG.Pand.0193100000040274','NL.IMBAG.Pand.0193100000068279'],
    description:'Laatgotische tweebeukige Broerenkerk met evenwijdige kappen, driezijdig koor, voormalige kloostergang en de zuidelijke boekhandelaanbouw.',
    realWorld:{
      address:'Achter de Broeren 1, Zwolle',construction:'Omstreeks 1500, gewijd in 1512',
      monumentStatus:'Rijksmonument 41549',bagRegisteredYear:1511,bagChurchFootprintM2:1171.82,
      bagAnnexFootprintM2:110.04,groundNapM:groundNap,naveRidgeNapM:naveRidge,
      southAisleRidgeNapM:aisleRidge,highestAhn6ReturnNapM:30.991,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/41549',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/41538',
      'https://www.zwolle.nl/erfgoed/broerenkerk',
      'https://www.herbestemming.nl/projecten/broerenkerk-zwolle',
      'https://www.trebbe.nl/project/broerenkerk/',
      'https://commons.wikimedia.org/wiki/Category:Broerenkerk_(Zwolle)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000040274',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000068279',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
