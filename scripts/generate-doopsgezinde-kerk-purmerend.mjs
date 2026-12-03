// Doopsgezinde vermaning aan de Kanaalstraat in Purmerend, in gebruik sinds ca. 1861.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='doopsgezinde-kerk-purmerend';
const origin=[125163,502180];
const angle=61.0*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.405;
const base=-.28;
const z=nap=>nap-groundNap;
const outline=[
  [6.74,5.91],[-7.18,5.94],[-7.13,3.36],[-8.29,3.4],
  [-8.29,.60],[-9.43,-.02],[-9.93,-.62],[-10.11,-1.36],[-10.04,-2.14],
  [-9.75,-2.96],[-8.28,-3.97],[-8.31,-6.34],[6.80,-6.45],
];
const footprint=prism(outline,base,z(11));
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(11))));
}
const hall=roof([-8.56,-6.49,6.85,3.67],[
  [-.003,-.567,7.718],[.003,.57,9.416],
]);
const wing=roof([-7.30,3.22,6.81,5.98],[[-.002,.011,2.748]]);
const entryLanding=roof([-10.18,-4.12,-7.92,1.15],[[.366,0,3.54]]);
const street=-8.26,centre=-1.44;
function gableSection(x,clip) {
  return [[-6.37,groundNap+base],[3.43,groundNap+base],[3.43,6.96-clip],
    [centre,9.77-clip],[-6.37,6.96-clip]].map(([y,h])=>[x,y,z(h)]);
}
const gable=hull([...gableSection(-8.53,0),...gableSection(-7.74,.40)]);
const pilasters=[];
for(const [y,h] of [[-6.18,7.15],[-2.90,9.18],[.02,9.18],[3.24,7.15]]) {
  pilasters.push(box(-8.67,y-.31,base,-8.13,y+.31,z(h-.15)));
  const course=(w,depth,top)=>ring3([[-8.37-depth,y-w],[-8.18,y-w],[-8.18,y+w],[-8.37-depth,y+w]],z(top));
  pilasters.push(hull([...course(.30,.23,h-.39),...course(.38,.31,h-.19),...course(.36,.29,h)]));
}
const topObelisk=box(-8.52,centre-.32,z(9.08),-8.08,centre+.32,z(9.94));
const cornice=hull([
  ...ring3([[-8.45,-6.39],[-8.26,-6.39],[-8.26,3.45],[-8.45,3.45]],z(5.42)),
  ...ring3([[-8.71,-6.39],[-8.20,-6.39],[-8.20,3.45],[-8.71,3.45]],z(5.85)),
  ...ring3([[-8.65,-6.39],[-8.20,-6.39],[-8.20,3.45],[-8.65,3.45]],z(6.02)),
]);
function face(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
function arch(at,width,sill,shoulder,head,depth) {
  const x=width/2;
  const outline=[[-x,sill],[x,sill],[x,shoulder],[.89*x,shoulder+.46*(head-shoulder)],
    [.60*x,shoulder+.82*(head-shoulder)],[0,head],[-.60*x,shoulder+.82*(head-shoulder)],
    [-.89*x,shoulder+.46*(head-shoulder)],[-x,shoulder]];
  const section=(d,drop)=>outline.map(([u,h],i)=>[...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.57,-.61),...section(-depth,depth+.13)]);
}
const cut=[
  arch(face(-8.54,centre,-1,0),1.75,.18,2.11,3.22,.44),
  arch(face(-8.54,centre,-1,0),1.93,3.76,6.34,7.56,.45),
  arch(face(-8.54,-4.52,-1,0),1.66,1.06,4.28,5.25,.42),
  arch(face(-8.54,1.63,-1,0),1.67,1.06,4.25,5.24,.42),
  arch(face(-8.54,centre,-1,0),.78,8.12,8.72,9.02,.37),
  arch(face(6.76,centre,1,0),1.32,2.22,4.89,5.57,.33),
];
for(const x of [-5.62,-2.36,.91,4.12]) {
  const y=-6.37-.009*x;
  cut.push(arch(face(x,y,0,-1),1.38,1.77,4.55,5.34,.40));
  cut.push(arch(face(x,3.43,0,1),1.43,3.02,4.62,5.41,.37));
}
for(const [y,h] of [[-5.22,6.80],[-4.32,7.32],[-3.40,7.84],[.53,7.84],[1.45,7.32],[2.34,6.80]]) {
  cut.push(arch(face(-8.54,y,-1,0),.78,6.09,h-.38,h,.26));
}
const church=union([hall,wing,entryLanding,gable,...pilasters,topObelisk,cornice]).subtract(union(cut));
const parts=church.decompose();
if(church.status()!=='NoError'||parts.length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Doopsgezinde kerk (Purmerend)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-11,-2],[-10.3,1.8],[-9.4,4.6],[-7.8,6.8],[-5,7],[-2,7],[2,7],[5.3,6.9],
      [7.6,4.6],[7.8,1.1],[7.8,-2.7],[7.4,-5.7],[4,-7.4],[0,-7.4],[-4,-7.3],[-8,-7.3],[-9.4,-5.7]],
    replacesBuildings:['NL.IMBAG.Pand.0439100000011070'],
    description:'Zaalkerk met brede neoromaanse drieledige straatgevel, verhoogde middentop, afgeronde stoep en lage uitbreiding achter de zijkant.',
    realWorld:{construction:'ca. 1861–1862',groundNapM:groundNap,naveRidgeNapM:8.57,
      gableTopNapM:9.94,bagFootprintM2:189.57},
    sources:[
      'https://purmerend.nl/geschiedenis-van-purmerend',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0141.php',
      'https://w3architecten.nl/projecten/constructie-kerkje-te-purmerend/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0439100000011070',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
