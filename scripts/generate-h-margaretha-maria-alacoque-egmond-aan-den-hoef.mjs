import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "h-margaretha-maria-alacoque-egmond-aan-den-hoef";
const origin = [105129,514985];
const angle = 14.50*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.30;
const base = -.64;
const z = (nap) => nap-groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}

function faceProfile([u,v],[nx,ny],profile,d) {
  return profile.map(([w,h]) => [u+d*nx-w*ny,v+d*ny+w*nx,z(h)]);
}

function niche(point,normal,width,sill,head,depth,rise=0) {
  const half=width/2;
  const profile=[[-half,sill],[half,sill]];
  if(rise) {
    for(let i=0;i<=12;i++) {
      const t=i*Math.PI/12;
      profile.push([half*Math.cos(t),head-rise+rise*Math.pow(Math.sin(t),.89)]);
    }
  } else {
    profile.push([half,head],[-half,head]);
  }
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[w,h>sill?h-1.42*(depth+.14):h]),depth),
  ]);
}

// De kap van het schip en de lagere lessenaarsdaken, afgeleid uit gemeten vlakken.
const naveSlope=[[.029,1.691,22.064],[-.031,-1.687,17.634]];
const nave=roofed(rect(-10.93,-6.83,17.01,4.01),naveSlope);
const westGable=roofed(rect(-11.15,-7.26,-10.65,4.25),[
  [.029,1.691,22.29],[-.031,-1.687,17.91],
]);
const aisles=[
  roofed([[-10.83,-9.64],[16.36,-10.12],[16.22,-6.61],[-10.69,-6.61]],[[.010,.623,14.903]]),
  roofed([[-8.37,3.83],[16.75,3.77],[16.77,6.70],[-8.37,7.17]],[[-.010,-.632,13.291]]),
];
const crossRoof=[[1.662,-.029,-6.43],[-1.661,.021,36.28]];
const arms=[
  roofed([[8.47,-12.49],[8.93,-12.65],[8.93,-15.18],[15.95,-15.4],[16.16,-8.99],
    [17.02,-8.98],[17.02,-4.75],[8.47,-4.75]],crossRoof),
  roofed([[8.40,2.0],[16.96,2.0],[16.94,12.02],[9.84,12.21],[9.77,9.58],[8.48,9.61]],crossRoof),
];

function apseOutline(u,v,rx,ry) {
  return Array.from({length:25},(_,i)=>{
    const a=-Math.PI/2+i*Math.PI/24;
    return [u+rx*Math.cos(a),v+ry*Math.sin(a)];
  });
}
// De ronde kooromgang heeft een lage, radiaal hellende kap. Daarboven het koor.
const ambulatoryFoot=apseOutline(18.34,-1.83,6.38,7.24);
const fa=apseOutline(18.17,-1.81,4.08,4.78);
const ambulatory=union([
  loft([[15.97,-9.02],...ambulatoryFoot,[15.87,5.46]],groundNap+base,
    [[15.97,-9.02],...ambulatoryFoot,[15.87,5.46]],6.64),
  loft([[15.95,-8.95],...ambulatoryFoot,[15.90,5.40]],6.59,[[15.91,-6.61],...fa,[15.91,2.97]],9.51),
]);
const choirFoot=apseOutline(16.81,-1.66,3.83,4.56);
const choir=union([
  loft([[15.70,-6.17],...choirFoot,[15.70,2.88]],groundNap+base,
    [[15.70,-6.17],...choirFoot,[15.70,2.88]],10.59),
  hull([...ring3([[15.73,-6.17],...choirFoot,[15.73,2.88]],z(10.54)),
    [16.17,-1.60,z(19.62)],[16.76,-1.63,z(19.55)]]),
]);

const flatRooms=[
  roofed([[-11.83,-12.25],[-7.95,-12.93],[-7.37,-9.46],[-10.60,-9.43]],[[0,-.013,5.99]]),
  roofed([[-2.51,-11.77],[3.06,-12.69],[3.57,-9.95],[-2.18,-9.70]],[[.015,.229,8.344]]),
  roofed([[7.81,-12.65],[9.73,-12.68],[9.71,-10.09],[7.87,-10.03]],[[.23,.04,4.91]]),
];
const sideRound=roofed([
  [-6.91,-9.60],...Array.from({length:17},(_,i)=>{
    const a=Math.PI+i*Math.PI/16;
    return [-4.92+1.98*Math.cos(a),-9.83+1.96*Math.sin(a)];
  }),[-2.92,-9.60],
],[[.16,.85,17.03]]);

// De westtoren met onder de spits een donkere opengewerkte omgang.
const tx=-10.71,ty=5.75;
const tower=loft(rect(-13.11,3.80,-8.31,7.83),groundNap+base,
  rect(-12.86,3.76,-8.54,7.95),18.79);
const topBand=loft(rect(-12.84,3.79,-8.56,7.92),18.36,
  rect(-13.14,3.49,-8.27,8.25),18.96);
const spireFoot=rect(-13.10,3.53,-8.31,8.21);
const spireShoulder=rect(tx-1.42,ty-1.32,tx+1.42,ty+1.32);
const skirt=loft(spireFoot,18.93,spireShoulder,20.44);
const needle=hull([...ring3(spireShoulder,z(20.40)),[tx-.15,ty+.11,z(31.52)]]);

const portal=roofed(rect(-12.68,-2.86,-10.66,1.00),[
  [1.671,-.011,29.06],[.01,1.48,10.64],[.01,-1.51,8.40],
]);
const portalStep=loft(rect(-13.02,-2.55,-12.44,.71),groundNap+base,
  rect(-12.87,-2.40,-12.42,.56),3.83);
const frontPiers=[-7.06,3.43].map(v=>loft(
  rect(-11.54,v-.36,-10.67,v+.36),groundNap+base,rect(-11.25,v-.28,-10.62,v+.28),9.39,
));

function dormer(u,v,down,low,width) {
  const box=rect(u-width/2,v-.58,u+width/2,v+.58);
  const brim=rect(u-width*.47,v-.55,u+width*.47,v+.55);
  const frame=loft(box,low-2.37,brim,low+.56);
  const cap=hull([...ring3(brim,z(low+.50)),[u,v+.60*down,z(low+1.18)],[u,v-.49*down,z(low+.99)]]);
  const inset=niche([u,v+.57*down],[0,-down],width*.52,low-.14,low+.64,.24,.25);
  return frame.add(cap).subtract(inset);
}
const dormers=[-4.62,.92,6.50].flatMap(u=>[
  dormer(u,-5.04,-1,13.84,1.12),dormer(u,2.22,1,14.04,1.10),
]);
const ridgeBell=roofed(rect(16.34,-2.36,17.16,-.90),[[0,1.18,23.60],[0,-1.18,19.74]]);
const bellGableNiches=[niche([16.34,-1.64],[1,0],.78,19.43,21.08,.29,.45),
  niche([17.16,-1.64],[-1,0],.78,19.43,21.08,.25,.45)];
const ridgeNotice=ridgeBell.subtract(union(bellGableNiches));
const churchMass=union([nave,westGable,...aisles,...arms,ambulatory,choir,...flatRooms,sideRound,
  tower,topBand,skirt,needle,portal,portalStep,...frontPiers,...dormers,ridgeNotice]);

function diamond(point,normal,w,h,depth) {
  const profile=[[0,h-.58],[w/2,h],[0,h+.58],[-w/2,h]];
  return hull([...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([u,v])=>[.89*u,v-.53]),depth)]);
}
const faces=[
  [[-12.98,5.82],[1,0]],[[-8.42,5.83],[-1,0]],[[tx,3.73],[0,1]],[[tx,7.92],[0,-1]],
];
const diamonds=faces.map(([p,n])=>diamond(p,n,.95,15.46,.24));
const bellOpenings=faces.flatMap(([p,[nx,ny]])=>[-1.20,-.4,.4,1.20].map(t=>
  niche([p[0]-.10*nx-t*ny,p[1]-.10*ny+t*nx],[nx,ny],.54,17.90,18.67,.31),
));
const westGrilles=[5.33,5.82,6.31].map(v=>niche([-13.04,v],[1,0],.30,9.34,10.64,.36));
const front=[niche([-11.15,-1.44],[1,0],5.39,11.02,14.77,.57,3.30),
  niche([-12.68,-.96],[1,0],2.42,3.80,6.59,.48),
  niche([-10.84,-5.48],[1,0],1.22,3.75,6.20,.36),
  ...[-4.48,2.20].map(v=>niche([-11.15,v],[1,0],1.25,5.34,6.43,.30)),
];
const wingOpenings=[
  niche([12.53,-15.30],[0,1],2.56,6.79,11.16,.43,2.53),
  niche([12.91,12.12],[0,-1],2.54,6.73,11.13,.45,2.52),
];
const aisleOpenings=[-4.62,.92,6.50].flatMap(u=>[
  niche([u,-9.81-.017*u],[0,1],1.53,5.30,8.18,.43,.75),
  niche([u,7.01-.014*u],[0,-1],1.50,5.31,8.18,.42,.76),
]);
const choirOpenings=[-.93,-.47,0,.47,.93].map(a=>{
  const u=18.34+6.38*Math.cos(a),v=-1.83+7.24*Math.sin(a);
  const mag=Math.hypot(Math.cos(a)/6.38,Math.sin(a)/7.24);
  const n=[-Math.cos(a)/6.38/mag,-Math.sin(a)/7.24/mag];
  return niche([u,v],n,1.04,4.17,5.92,.34,.53);
});
const church=churchMass.subtract(union([
  ...diamonds,...bellOpenings,...westGrilles,...front,...wingOpenings,...aisleOpenings,...choirOpenings,
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"H. Margaretha Maria Alacoque",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17,-9],[-17,-3],[-17,2],[-16,8],[-10,11],[-3,9],[4,9],[7,13],
    [12,14],[18,10],[24,8],[26,1],[26,-4],[25,-9],[17,-13],[17,-16],[7,-14],[4,-13]],
  replacesBuildings:["NL.IMBAG.Pand.0373100000017500"],
  description:"Hoeverkerk in Egmond aan den Hoef met asymmetrische westgevel, ingesnoerde naaldspits, dwarsschip en ronde kooromgang.",
  realWorld:{heightMetres:28.22,architect:"Jan Stuyt",construction:"1923"},
  sources:[
    "https://rk-bronvanlevendwater.nl/kerken/h-m-m-alacoque/",
    "https://www.egmond.nl/rooms-katholieke-kerk-margaretha-maria-alacoque-65ce5c5823162f6eaffe4427",
    "https://www.arsacal.nl/index.php?id=3284&p=contentitem",
    "https://flessenpostuitegmond.nl/r-k-kerk-egmond-aan-den-hoef-bestaat-dit-jaar-100-jaar/",
    "https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0061.php",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0373100000017500",
  ],
}});
