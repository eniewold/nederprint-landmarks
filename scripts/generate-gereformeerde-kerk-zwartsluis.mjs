import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-kerk-zwartsluis';
const origin = [201193,517330];
const angle = 122.24 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .44;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}

const nave = roofed([
  [-20.06,-14.97],[-19.62,-14.97],[-19.61,-19.01],[8.12,-19.0],[8.07,-2.89],[-19.74,-2.95],
],[[0,-.989,8.0],[0,.992,29.789]]);
const lowMeetingRooms = roofed([
  [-17.9,2.7],[-16.86,2.7],[-16.83,-3.23],[8.1,-3.14],[4.67,-2.86],[7.35,2.09],
  [12.04,2.05],[12.03,5.6],[-3.14,10.72],[-13.06,10.7],[-13.08,8.21],[-16.87,8.21],[-16.87,6.04],[-17.9,6.04],
],[[0,0,4.14]]);
const rectory = roofed([
  [-3.35,2.4],[12.03,2.05],[12.01,23.43],[-3.31,27.34],[-3.18,10.73],
],[
  [0,0,7.48],[1.776,0,10.22],[-1.729,0,25.11],[0,1.704,1.16],[-.447,-1.69,49.39],
]);
const smallEntrances = [
  box(-17.88,2.71,base,-16.72,6.04,z(3.28)),
  roofed(rect(-1.5,10.71,4.35,13.43),[[-.036,.011,8.32]]),
  roofed(rect(-.16,13.14,3.83,15.77),[[-.02,.008,9.0]]),
  roofed(rect(-.44,15.62,4.67,18.55),[[-.062,0,8.67]]),
];

const gableShape=[
  [-19.09,groundNap+base],[-2.91,groundNap+base],[-2.91,12.13],[-4.04,12.13],[-4.04,12.98],[-5.72,13.08],
  [-5.72,14.18],[-7.32,14.35],[-7.32,15.48],[-8.37,16.01],[-8.37,17.4],[-9.25,18.2],
  [-9.25,20.23],[-12.56,20.23],[-12.56,18.16],[-13.62,17.21],[-13.62,16.02],[-14.64,15.47],
  [-14.64,14.32],[-16.13,14.17],[-16.13,13.07],[-17.83,12.98],[-17.83,12.11],[-19.09,12.11],
];
const gable = prism(gableShape,0,1.48).rotate([90,0,90]).translate([-20.16,0,0]).translate([0,0,z(0)]);

const towerFoot = rect(-20.14,-12.68,-17.24,-9.35);
const plinth = rect(-20.26,-12.79,-17.1,-9.22);
const belfry = rect(-20.0,-12.4,-17.49,-9.63);
const narrower = rect(-19.69,-11.99,-17.76,-9.94);
const lantern = rect(-19.54,-11.84,-18.05,-10.07);
const spire = union([
  prism(towerFoot,z(16.1),z(21.86)),
  hull([...ring3(towerFoot,z(21.45)),...ring3(plinth,z(22.18)),...ring3(belfry,z(22.54))]),
  prism(belfry,z(22.45),z(23.86)),
  hull([...ring3(belfry,z(23.68)),...ring3(narrower,z(24.77))]),
  prism(narrower,z(24.64),z(25.95)),
  hull([...ring3(narrower,z(25.79)),...ring3(lantern,z(26.63)),[-19.63,-10.98,z(30.58)]]),
]);

function arch(centre, along, inside, width, sill, head, depth, peak=1.48) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,head-peak*r],[0,head],[-r,head-peak*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.26,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const cutouts = [
  arch([-20.16,-16.67],[0,1],[1,0],1.61,.62,3.72,.51),
  arch([-20.16,-5.62],[0,1],[1,0],1.64,.62,3.74,.51),
  arch([-20.16,-11.01],[0,1],[1,0],4.24,5.89,14.2,.65),
  arch([-20.18,-11.03],[0,1],[1,0],1.49,17.25,20.6,.45),
  arch([8.08,-11.04],[0,1],[-1,0],2.96,6.75,13.52,.46),
  arch([-20,-11.03],[0,1],[1,0],1.04,22.64,23.65,.42),
];
for (const y of [-12.17,-10.99,-9.81]) {
  cutouts.push(arch([-20.16,y],[0,1],[1,0],.93,2.31,4.29,.48));
}
for (const x of [-15.55,-10.22,-4.83,1.02,6.09]) {
  cutouts.push(arch([x,-19.01],[1,0],[0,1],2.1,4.09,10.17,.77));
  cutouts.push(arch([x,-2.92],[1,0],[0,-1],2.0,5.11,10.16,.52));
}
for (const [x,y] of [[-12.47,8.27],[-7.57,10.7]]) {
  cutouts.push(arch([x,y],[1,0],[0,-1],1.38,1.27,3.38,.34));
}

const ornament = [];
for (const [y,width,height] of [[-18.22,1.06,12.35],[-14.98,1.03,14.13],[-7.18,1.03,14.16],[-3.91,1.05,12.37]]) {
  const foot = rect(-20.34,y-width/2,-19.62,y+width/2);
  ornament.push(hull([...ring3(foot,base),...ring3(foot,z(height)),[-20,y,z(height+1.05)]]));
}
const steps=box(-21.18,-17.52,base,-20,-15.86,z(1.06));
const otherSteps=box(-21.18,-6.43,base,-19.96,-4.8,z(1.06));
const walls=union([nave,lowMeetingRooms,rectory,...smallEntrances,gable,spire,...ornament,steps,otherSteps]);
const centreMullion=box(-20.1,-11.46,z(5.71),-19.35,-10.56,z(12.94));
const landmark=walls.subtract(union(cutouts)).add(centreMullion);
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Gereformeerde Kerk (Zwartsluis)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.15,-17],[-22.15,-11.39],[-22.15,-5.44],[-19.69,.55],[-19.49,5.09],[-17.86,9.97],
    [-12.5,12.05],[-6.3,12.33],[-4.79,18.3],[-4.77,25.67],[-4.37,28.64],[1.74,28.17],
    [7.03,26.99],[12.88,24.5],[13.31,20.36],[13.38,13.7],[13.24,6.17],[12.78,1.01],
    [8.98,0],[9.33,-5],[9.25,-11.28],[9.57,-18.58],[4.56,-20.3],[-1.75,-20.52],[-9.45,-20.47],[-17.5,-20.32]],
  replacesBuildings:['NL.IMBAG.Pand.1896100000013273'],
  description:'Neorenaissancistische Doleantiekerk met getrapte voorgevel, groot venster en een sierlijke gevelspits. De latere vergaderbouw en pastorie zijn onderdeel van hetzelfde BAG-pand.',
  realWorld:{built:1893,monument:506332,groundNapM:groundNap,naveRidgeNapM:18.88,highestAhnReturnNapM:30.495,modelSpireTipNapM:30.58},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/506332',
    'https://www.ontdekdeijsseldelta.nl/dagje-uit/kunst-cultuur/14844-gereformeerde-kerk-zwartsluis-1/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1896100000013273',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
