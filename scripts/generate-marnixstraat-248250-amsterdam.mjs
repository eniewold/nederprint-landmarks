import {
  Manifold, CrossSection, box, rect, ring3, hull, union, writeLandmark,
} from "./efteling-kit.mjs";

// Europarking, Marnixstraat. X volgt de westgevel richting zuiden.
// Hoogten ten opzichte van de kade, aan de waterkant tot ruim onder de waterlijn.
const slug = "marnixstraat-248250-amsterdam";
const base = -1.32;
const deck = 21.87, parapet = 22.87, length = 70.98, depth = 38.62;
const parts = [], cuts = [];
const block = (x,y,u,v,z,h) => parts.push(box(x,y,z,u,v,h));

// De parkeerlagen zijn herkenbaar aan de zes doorgaande donkere stroken
// tussen de witte betonbanden. Elke nis krijgt een schuine bovendorpel.
function recess(x,y,dx,dy,width,z,h,d = .49) {
  cuts.push(hull([-.15,d].flatMap(a => [0,width].flatMap(b => {
    const p = [x + dx*b - dy*a, y + dy*b + dx*a];
    return [[...p,z],[...p,z + h - 1.24*a]];
  }))));
}
function garage() {
  parts.push(box(0,0,base,length,depth,parapet)
    .subtract(box(1.02,1.02,deck,length-1.02,depth-1.02,parapet+1)));
  for (let floor = 0; floor < 6; floor++) {
    const z = 5.64 + floor*2.725;
    recess(15.3,0,1,0,46.21,z,1.51);
    recess(62.52,0,1,0,7.44,z,1.51,.71);
    recess(length,1,0,1,depth-2,z,1.51);
    recess(length-1,depth,-1,0,length-2,z,1.51);
    recess(0,depth-1,0,-1,depth-2,z,1.51);
  }
  // Vrije begane grond tussen de kolommen, ingevuld achter diepe nissen.
  const spacings = [1.73,13.95,24.75,35.55,46.35,57.15,length-1.73];
  for (const [j,x] of spacings.slice(0,-1).entries()) {
    const w=spacings[j+1]-x-1.08;
    recess(x+.54+w,depth,-1,0,w,.19,4.24,1.22);
    if (x>=24) recess(x+.54,0,1,0,w,.16,3.98,x<56?.56:1.04);
  }
  for(const [a,b] of [[2.32,13.54],[14.62,24.28],[25.31,36.3]]) {
    recess(0,b,0,-1,b-a,.16,4.2,1.04);
    recess(length,a,0,1,b-a,.16,4.2,1.04);
  }
  // Liften naar het bovenste parkeerterrein, met een smalle uitbouw,
  // de luifel bij de uitgang en de twee uiteinden van de installatierekken.
  block(12.88,15.92,17.04,23.91,deck-.58,28.22);
  block(16.82,18.12,18.49,21.98,deck-.48,26.37);
  block(13.13,23.72,17.42,25.9,deck-.41,22.89);
  block(13.1,22.59,14.24,23.77,27.7,30.34);
  block(15.35,22.48,16.76,23.84,27.7,29.23);
  block(12.9,16.03,14.02,17.22,27.7,29.47);
  recess(15.78,23.91,-1,0,1.53,22.91,3.03,.39);
  recess(18.49,18.77,0,1,2.49,22.13,2.93,.36);
}

// Een omloop is één continu schroefvlak. Het profiel in straal en hoogte
// omvat alle betonnen borstweringen, de verdiepte stroken en de rijbaan.
// Het AHN-profiel bij r=6,6 m geeft per omloop ongeveer 2,7 m stijging.
// De extrusie-as loopt met de klok mee, spiraal links loopt juist tegen.
function spiral(cx, right) {
  const pitch=2.69, top=19.16;
  const profile=[[3.85,base],[8.16,base],[8.16,2.62],[9.29,4.02]];
  for(let j=0;j<6;j++) {
    const z = top + .97 - pitch*(6-j);
    profile.push([9.29,z],[8.70,z],[8.70,z+.79],[9.29,z+1.53]);
  }
  profile.push([9.29,top+1.01],[8.25,top+1.01],[8.25,top],
    [4.85,top],[4.85,top+1.01],[3.85,top+1.01]);
  const ramp = Manifold.extrude(new CrossSection([profile]),1,91)
    .warp(v => {
      const [radius,z,t]=v;
      const a=((right?116:412)-348*t)*Math.PI/180;
      v[0]=cx+radius*Math.cos(a);
      v[1]=-10.8+radius*Math.sin(a);
      v[2]=z + (z>3 ? pitch*(right?t:1-t) : 0);
    });
  if(ramp.status()!=="NoError")throw new Error(ramp.status());
  parts.push(ramp);
  // Verdiepte puien en steunberen rond de in beton gevatte binnenruimten.
  for(let j=0;j<8;j++){
    const a=((right? -105:126)+j*19.5)*Math.PI/180;
    const c=Math.cos(a), s=Math.sin(a);
    recess(cx+8.22*c+.81*s,-10.80+8.22*s-.81*c,-s,c,1.62,.12,2.55,.61);
  }
}

function connections() {
  // De beide rechtstanden komen tussen de ronde schachten aan op het dek.
  block(2.06,-8.07,14.94,.37,base,deck);
  block(3.27,-10.77,13.73,-7.2,base,deck);
  block(6.78,-14.83,10.22,-9.6,base,deck);
  block(2.08,-7.94,3.17,.23,base,parapet);
  block(13.83,-7.94,14.92,.23,base,parapet);
  block(7.98,-10.86,9.02,1.11,deck-.18,parapet);
  cuts.push(box(3.17,-8.04,deck,7.98,1.25,24));
  cuts.push(box(9.02,-8.04,deck,13.83,1.25,24));
  // Waterkants lage uitbouw en de smalle nevenruimten op de BGT-grens.
  block(4.44,-15.60,13.19,-13.6,base,3.92);
  for(const x of [6.25,8.35,10.45])recess(x,-15.6,1,0,1.15,.42,2.41,.4);
  block(-9.28,-5.02,-.03,-2.23,base,2.87);
  block(22.94,-5.51,37.54,-2.54,base,2.86);
  for(let j=0;j<4;j++)recess(26.72+2.7*j,-5.51,1,0,1.75,.28,2.18,.33);
  for(let j=0;j<2;j++)recess(-8.78+2.25*j,-5.02,1,0,1.32,.28,2.18,.33);
}
garage();
spiral(-.59,false);
spiral(17.61,true);
connections();
const building = union(parts).subtract(union(cuts)).asOriginal().simplify(.0006);
if(building.status()!=="NoError" || building.decompose().length!==1)
  throw new Error("Niet één gesloten parkeergebouw: "+building.status()+", delen "+building.decompose().length);
const catalog={
  name:"Europarking · Marnixstraat 248–250",
  origin:[120194.683,487018.401], xAxis:[.38575425,-.92260157],
  groundHeight:43.459, groundOffsetMetres:0,
  groundSamplePoints:[[9.609,-17.721],[9.238,-17.238],[9.207,-16.975]],
  replacesBuildings:["0363100012185422","0363100012243632","0363100012243633",
    "0363100012243634","0363100012245310"].map(id=>"NL.IMBAG.Pand."+id),
  description:"Europarking aan de Singelgracht. De lokale X-as volgt de lange watergevel vanaf de noordwesthoek. Twee in tegengestelde richting lopende spiraalbanen rond open schachten sluiten aan op het parkeerdek. Onderaan liggen de ruimten van Waterkant.",
  realWorld:{groundNapM:.469,lengthM:length,depthM:depth,deckHeightM:deck,
    liftTowerM:28.22,outerRadiusM:9.29,innerRadiusM:3.85,pitchM:2.69},
  sources:[
    "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items?bbox=120170,486950,120260,487038&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json",
    "https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand/items?bbox=120170,486950,120260,487038&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "Gemeente Amsterdam, openbare panoramabeelden 2021–2025",
    "https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_001049/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_001045/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_001042/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_001038/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001979/pano_0001_000210/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001979/pano_0001_000213/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00153/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00160/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2022/06/28/TMX7316010203-002637/pano_0000_000010/equirectangular/panorama_4000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001979/pano_0001_000199/equirectangular/panorama_4000.jpg"
  ]
};
await writeLandmark({slug, base, nodes:[["building:Europarking met spiraalbanen",building]],catalog});
