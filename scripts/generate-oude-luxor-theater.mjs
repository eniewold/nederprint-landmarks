import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='oude-luxor-theater';
const angle=15.65*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=-.99;
const base=-.75;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(29)));
}
function tapered(a,b,z0,z1) {
 return hull([...ring3(a,relative(z0)),...ring3(b,relative(z1))]);
}

const hall=roofed([[-9.28,-38.22],[12.12,-38.06],[12.10,-6.12],[-9.73,-6.32],[-8.60,-15.79]],
 [[.256,-.001,15.297],[-.251,0,16.033]]);
const frontHouse=roofed([[-9.95,-4.69],[-.44,.15],[1.51,1.14],[10.17,5.54],[11.94,4.52],
 [12.13,-8.22],[-9.59,-8.19]], [[-.004,-.007,12.366]]);
const sideFoyer=roofed([[8.93,-10.04],[11.78,-10.05],[11.78,.83],[8.93,.84]], [[-.008,.013,15.562]]);
const upperGallery=roofed([[8.87,.53],[11.87,.51],[11.98,3.8],[8.94,2.72]], [[-.016,-.003,14.33]]);
const sideWing=roofed([[11.57,-48.98],[17.31,-48.74],[16.77,8.73],[11.92,6.49],[11.92,3.77],
 [11.58,2.75]], [[-.01,0,22.137]]);
const stageHouse=roofed([[-9.24,-49.49],[11.92,-49.07],[11.97,-37.72],[-9.12,-38.32]],
 [[.004,.002,20.829]]);
const rearExtension=roofed([[-8.67,-49.14],[11.88,-48.98],[11.84,-51.29],[-8.60,-51.68]],
 [[0,-.005,12.652]]);
const westPlant=roofed(rect(-8.20,-44.57,-6.02,-40.86),[[-.004,.019,23.565]]);
const centrePlant=roofed(rect(2.53,-38.90,4.69,-37.67),[[.008,0,21.643]]);
const eastPlant=roofed(rect(9.42,-41.03,10.77,-39.32),[[.008,0,21.659]]);

const c=.893;
const s=.450;
const facade=(u,v)=>[c*u-s*v+.49,s*u+c*v+.31];
function towerProfile(width,front,rear) {
 return [[-width,rear],[width,rear],[width,.08],[width*.83,front*.62],[width*.44,front*.91],
 [0,front],[-width*.44,front*.91],[-width*.83,front*.62],[-width,.08]].map(([u,v])=>facade(u,v));
}
const towerFoot=towerProfile(.75,.24,-1.30);
const towerWall=towerProfile(1.19,1.27,-1.38);
const lightTower=hull([
 ...ring3(towerFoot,relative(3.83)),...ring3(towerWall,relative(5.47)),
 ...ring3(towerWall,relative(17.91)),...ring3(towerProfile(.82,.83,-1.11),relative(18.33)),
]);
const foyerFrame=tapered(
 [[-4.95,-.72],[5.41,-.72],[5.41,.03],[-4.95,.03]].map(p=>facade(...p)),
 [[-4.88,-.71],[5.36,-.71],[5.36,.00],[-4.88,.00]].map(p=>facade(...p)),
 groundNAP+base,3.66);

function frontRecess(u,v,width,sill,head,depth) {
 return hull([sill,head].flatMap((z,i)=>[u-width/2,u+width/2].flatMap(x=>
  [v-.53,v+depth].map(d=>[...facade(x,-d),relative(z-(i===1?1.13*(d-v+.53):0))]))));
}
const facadeRecesses=[
 frontRecess(-2.41,.06,2.42,.09,2.93,1.07),
 frontRecess(.48,.06,2.01,-.39,3.08,1.14),
 frontRecess(3.13,.06,2.1,.10,2.93,1.05),
 frontRecess(-8.15,.10,2.24,.19,1.70,.57),
 frontRecess(8.06,.08,2.13,.16,1.80,.60)
];
for(const z of [4.43,7.17,9.81]) {
 facadeRecesses.push(frontRecess(-8.46,.13,1.63,z,z+1.57,.52));
 facadeRecesses.push(frontRecess(8.45,.13,1.70,z,z+1.57,.53));
}

function galleryRecess(sill,head,width,depth) {
 return hull([sill,head].flatMap((z,i)=>[-width/2,width/2].flatMap(u=>
  [-.35,depth].map(d=>[14.36+.908*u+.419*d,7.62+.419*u-.908*d,relative(z-(i===1?1.12*(d+.35):0))]))));
}
facadeRecesses.push(galleryRecess(3.0,10.64,3.54,.87),galleryRecess(.63,2.50,2.98,.59));

const detailed=union([hall,frontHouse,sideFoyer,upperGallery,sideWing,stageHouse,rearExtension,westPlant,centrePlant,eastPlant,
 lightTower,foyerFrame]).subtract(union(facadeRecesses));
const theater=new Manifold(detailed.getMesh());
const unsupported=downFaces(theater,base);
if(unsupported.length||theater.decompose().length!==1||theater.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:theater.decompose().map(part=>part.boundingBox()),genus:theater.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:theater',theater]],catalog:{
 name:'Oude Luxor Theater (Rotterdam)',origin:[92390,437561],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-7.6,-1.97],[-5.7,-.97],[-3.4,.08],[-1.95,1.59],[.13,3.02],[2.65,3.96],[4.36,4.79]],
 replacesBuildings:['NL.IMBAG.Pand.0599100000644900'],
 description:'Oude Luxor aan de Kruiskade, met zijn afgeronde lichttorentje, lage foyer, flauw zadeldak en verhoogd toneelhuis.',
 realWorld:{address:'Kruiskade 10, Rotterdam',construction:'geopend in 1917, straatgevel vernieuwd in 2014',
 groundNapM:groundNAP,lightTowerNapM:18.33,hallRidgeNapM:15.69,bagFootprintM2:1390.57},
 sources:['https://www.luxortheater.nl/over-luxor/geschiedenis','https://audedebroissia.com/projects/oude-luxor-theater',
 'https://audedebroissia.com/site/assets/files/1106/adb16_oude_luxor_do_welstand_a_20130918_l-1.pdf',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000644900','https://www.ahn.nl/ahn-viewer'],
}});
