import { downFaces, hull, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'doopsgezinde-kerk-almelo';
const origin = [242011, 486255];
const angle = -167.91 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 11.99;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

const naveRidge = 23.00;
const nave = roofed([
  [-10.70,-4.18],[4.10,-3.95],[11.07,-.19],[11.51,3.43],[-10.31,4.32],
],[
  [-.004,-1.170,22.932],[-.006,1.219,23.028],
  [-1.578,.062,35.724],[-.930,1.644,29.511],
]);
const rearWing = roofed([[10.95,-.22],[13.46,.80],[13.29,3.23],[11.29,3.43]],
  [[.015,-.008,17.686]]);
const rearLink = roofed([[13.22,.72],[15.51,1.65],[13.28,3.23],[13.05,3.22]],
  [[-.010,-.003,14.855]]);

const facadeApex = 23.32;
const facadeCapPeak = 23.39;
const facadeX = -10.53;
const shear = .047;
function facadeSolid(profile,outside,inside) {
  return prism(profile.map(([y,nap])=>[y,z(nap)]),facadeX-outside,facadeX-inside)
    .transform([shear,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1]);
}

// De halsgevel is één verticale doorsnede. De ingezwenkte schouders en
// het driehoekige fronton liggen vóór de doorlopende kap van de zaal.
const left = [
  [-4.25,19.36],[-3.72,19.36],[-3.18,19.50],[-2.72,19.81],[-2.35,20.28],
  [-2.10,20.86],[-1.95,21.52],[-1.89,22.27],
];
const right = left.map(([y,nap])=>[-y+.06,nap-.03]);
const silhouetteProfile = [
  [-4.25,floor],left[0],...left.slice(1),[.03,facadeApex],
  ...right.slice().reverse(),[4.31,floor],
];
const facade = facadeSolid(silhouetteProfile,.10,-.61);

const centreWindowHead = 19.58;
const centreRelief = facadeSolid([
  [-1.49,floor],[-1.49,19.91],[-1.31,20.27],[-.88,20.65],[-.41,20.85],
  [.03,20.91],[.48,20.85],[.91,20.65],[1.35,20.27],[1.54,19.91],[1.54,floor],
],.28,-.02);

function front(y,depth) {
  return [facadeX+shear*y-depth,y];
}

function band(path,height,reach) {
  return path.slice(1).map((b,i) => {
    const a=path[i];
    return hull([a,b].flatMap(([y,nap])=>[
      [...front(y,-.16),z(nap-height/2-.16)],
      [...front(y,reach),z(nap-height/2+reach)],
      [...front(y,reach),z(nap+height/2+reach)],
      [...front(y,-.16),z(nap+height/2-.16)],
    ]));
  });
}

const facadeMouldings = [
  ...band(left.map(([y,nap])=>[y,nap-.22]),.26,.22),
  ...band(right.map(([y,nap])=>[y,nap-.22]),.26,.22),
  ...band([[-2.02,22.01],[2.09,22.01]],.37,.32),
  ...band([[-1.82,22.11],[.03,facadeCapPeak-.12-.27],[1.89,22.11]],.24,.27),
  ...band([[-1.67,15.77],[1.71,15.77]],.32,.42),
  ...band([[-1.63,19.80],[-1.47,20.12],[-1.10,20.47],[-.61,20.71],
    [.03,20.77],[.65,20.70],[1.11,20.47],[1.49,20.12],[1.66,19.80]],.17,.39),
  ...band([[-1.61,21.57],[-1.36,21.34],[-1.08,21.20],[-.78,21.13],
    [-.48,21.20],[-.23,21.36],[.03,21.60],[.26,21.37],[.54,21.19],
    [.85,21.13],[1.15,21.21],[1.39,21.35],[1.67,21.58]],.13,.14),
  ...[-1,1].flatMap(side=>band([[side*1.98,19.03],[side*2.35,18.65],
    [side*2.73,18.51],[side*3.09,18.48],[side*3.36,18.54]],.10,.14)),
];

const pilasters = [
  ...[-3.96,4.02].map(y=>facadeSolid([
    [y-.27,floor],[y+.27,floor],[y+.27,19.21],[y-.27,19.21],
  ],.22,-.03)),
  ...[-1.20,1.25].map(y=>facadeSolid([
    [y-.20,floor],[y+.20,floor],[y+.20,19.86],[y-.20,19.86],
  ],.40,.17)),
];
const plinth = facadeSolid([
  [-4.26,floor],[4.31,floor],[4.31,12.62],[-4.26,12.62],
],.21,-.12);

function frontAt(y,baseDepth) {
  return (u,d)=>front(y+u,baseDepth+d);
}

function sideFace(a,b,t=.5) {
  const dx=b[0]-a[0];
  const dy=b[1]-a[1];
  const length=Math.hypot(dx,dy);
  return (u,d)=>[a[0]+t*dx+(u*dx+d*dy)/length,a[1]+t*dy+(u*dy-d*dx)/length];
}

function recess(project,profile,depth) {
  return hull([-depth,.46].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.23*d)])));
}

function arch(project,width,sill,spring,head,depth,pointed=true) {
  const h=width/2;
  const r=head-spring;
  const flank=pointed?.50:.65;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.86*h,spring+flank*r],
    [.51*h,spring+.85*r],[0,head],[-.51*h,spring+.85*r],[-.86*h,spring+flank*r],[-h,spring]],depth);
}

const localSouth = [[11.51,3.43],[-10.31,4.32]];
const localNorthAngle = [[4.10,-3.95],[11.07,-.19]];
const cuts = [
  arch(frontAt(.03,.31),1.69,11.87,14.23,15.37,.43,false),
  arch(frontAt(.03,.31),1.58,16.08,18.58,centreWindowHead,.66),
  ...[-2.63,2.69].map(y=>arch(frontAt(y,.09),1.39,14.36,17.01,18.14,.47)),
  ...[.22,.33].map(t=>arch(sideFace(...localSouth,t),1.03,15.07,16.75,17.46,.35)),
  ...[.21,.48].map(t=>arch(sideFace(...localNorthAngle,t),1.02,15.07,16.70,17.43,.34)),
  recess(sideFace(...localSouth,.33),[[-.47,12.02],[.47,12.02],[.47,14.61],[-.47,14.61]],.13),
];

const solid = union([nave,rearWing,rearLink,facade,centreRelief,...facadeMouldings,...pilasters,plinth]);
const landmark = solid.subtract(union(cuts));
if (landmark.status()!=='NoError'||landmark.decompose().length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:landmark.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const tooSteep=downFaces(landmark,base);
if(tooSteep.length) throw Error(JSON.stringify(tooSteep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Doopsgezinde Kerk (Almelo)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-12.21,-4.41],[-12.36,-2.62],[-12.32,-.57],[-12.28,1.47],
      [-12.22,3.52],[-11.87,4.80],[-9.78,5.02],[-7.03,4.86],[-4.28,4.76],
      [-1.50,4.55],[1.35,4.47],[4.23,4.30],[7.28,4.15],[9.28,4.02],[11.51,4.11],
      [13.93,3.62],[15.85,2.21],[15.32,1.21],[13.76,.42],[12.68,-.08],[11.07,-.66],
      [9.56,-1.25],[8.05,-2.00],[6.02,-3.31],[3.56,-4.54],[-1.04,-4.64],
      [-5.64,-4.86],[-9.70,-4.79]],
    replacesBuildings:['NL.IMBAG.Pand.0141100000008363'],
    description:'Torenloze doopsgezinde vermaning met ingezwenkte classicistische halsgevel, drie spitsboogvensters en het verlaagde achterste bouwdeel.',
    realWorld:{
      address:'Grotestraat 57, Almelo',construction:1684,streetFacade:'1791–1792',
      monumentStatus:'Rijksmonument 7478',bagFootprintM2:167.47,groundNapM:groundNap,
      naveRidgeNapM:naveRidge,facadeApexNapM:facadeCapPeak,highestAhn6ReturnNapM:23.101,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/7478',
      'https://dgtwente.doopsgezind.nl/doopsgezinde-gemeente-almelo-2/',
      'https://erfgoedalmelo.nl/doopgezinde-kerk/',
      'https://www.dbnl.org/tekst/kuil005prov01_01/kuil005prov01_01_0004.php',
      'https://kerkfotografie.nl/doopsgezinde-kerk-almelo/',
      'https://www.uitinalmelo.nl/wat-te-doen/er-op-uit/2532-doopsgezinde-kerk-almelo/',
      'https://commons.wikimedia.org/wiki/File:Dichtgezette_deur_(1684)_in_de_zuidgevel_-_Almelo_-_20276012_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0141100000008363',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
