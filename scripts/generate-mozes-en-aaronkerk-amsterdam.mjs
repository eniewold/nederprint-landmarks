// Mozes en Aäronkerk, Waterlooplein 207, Amsterdam.
// Lokale meters met de X-as langs de voorgevel en de Y-as naar de Jodenbreestraat.
// Het nulpunt is de as van de hoofdingang. De meetlijnen komen uit BAG en AHN.
// node scripts/generate-mozes-en-aaronkerk-amsterdam.mjs
import { Manifold, box, dome, hull, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.55;
const built = [], cuts = [];
const draw = (...parts) => built.push(...parts);
const slab = (x, y, w, d, z) => ring3(rect(x - w/2, y - d/2, x + w/2, y + d/2), z);
const square = (x,y,w,z) => slab(x,y,w,w,z);
const bar = (x,y,w,d,z,h) => box(x-w/2,y-d/2,z,x+w/2,y+d/2,h);
function cornice(x,y,w,d,z,projection,thickness) {
  const b = slab(x,y,w+2*projection,d+2*projection,z);
  draw(hull([...slab(x,y,w-.22,d-.22,z-projection-.36),...b,
    ...b.map(([a,c]) => [a,c,z+thickness])]));
}
// Blinde vensternis. De dagkant helt naar binnen onder het boogveld.
function opening(x,y,angle,width,low,head,rise,depth) {
  const r = width/2;
  const arch = rise ? Array.from({length:15},(_,j) => {
    const t=j*Math.PI/14;
    return [r*Math.cos(t),head-rise+rise*Math.sin(t)];
  }) : [[-r,head],[r,head]];
  cuts.push(hull([-.8,depth].flatMap(d=>[
    [-r,d,low],[r,d,low],...arch.map(([a,h])=>[a,d,h-d*1.25])
  ])).rotate([0,0,angle]).translate([x,y,0]));
}
// Twee haakse doorgangen per klokkenverdieping. De spaarbogen sluiten
// met een afschuining steiler dan 45 graden om zonder steun te printen.
function arcade(x,y,r,z,h) {
  const outline=[[-r,z],[r,z],[r,h-r*1.37],[r*.78,h-r*.9],
    [0,h],[-r*.78,h-r*.9],[-r,h-r*1.37]];
  const opening=hull([-4,4].flatMap(d=>outline.map(([a,b])=>[a,d,b])));
  for (const angle of [0,90]) cuts.push(opening.rotate([0,0,angle]).translate([x,y,0]));
}
// De omhullende van de torens versmalt van 5,6 naar 4,3 m. De vierkante
// lantaarns dragen een flauw tentdak met een vereenvoudigde bekroning.
function tower(x,y,highest) {
  draw(bar(x,y,5.65,5.67,14,21.08));
  cornice(x,y,5.74,5.8,20.36,.37,.45);
  for (const [w,z,h,r] of [[5.18,20.75,28.06,1.18],[4.32,27.92,34.78,.93]]) {
    draw(bar(x,y,w,w,z,h));
    const a=w/2-.37;
    for (const dx of [-a,a]) for (const dy of [-a,a]) {
      draw(bar(x+dx,y+dy,1.02,1.02,z+.06,h-.61));
    }
    cornice(x,y,w,w,z+.53,.19,.27);
    cornice(x,y,w,w,h-.41,.39,.45);
    arcade(x,y,r,z+.94,h-1.11);
  }
  draw(hull([...square(x,y,4.74,34.71),...square(x,y,1.17,36.69)]));
  draw(dome([x,y],[[.67,35.9],[.67,36.94],[.51,37.34],[.49,highest]],16));
  // Klein driehoekig fronton boven de onderste boog.
  draw(hull([y-2.95,y-2.28].flatMap(d=>[
    [x-1.93,d,27.85],[x+1.93,d,27.85],[x,d,28.97]
  ])));
}
// Schip, schilddak en de getrapte sluiting aan de achterstraat. De nok
// loopt van Y=13 tot Y=25 en de dakvoet ligt op ca. 20 m boven de stoep.
draw(box(-11.34,0,base,11.38,36.74,20.27));
draw(box(-11.14,36.48,base,11.24,40.4,14.4));
draw(box(-6.31,34.6,base,6.53,40.83,20.27));
draw(hull([...slab(.02,18.86,22.72,35.64,20.12),
  [.02,13.07,26.99],[.02,25.41,26.99]]));
draw(hull([...slab(.1,35.4,12.79,10.72,20.15),[.1,30.23,24.49],[.1,36.54,23.57]]));
for (const x of [-8.65,8.77]) {
  draw(hull([...slab(x,37.83,4.81,5.08,14.27),[x,36.4,17.4],[x,38.85,15.66]]));
}
cornice(.02,18.4,22.72,36.51,19.92,.32,.4);
for (const sign of [-1,1]) {
  const x = sign<0 ? -11.34 : 11.38;
  for (const y of [8.14,16.01,23.88,31.75]) {
    opening(x,y,sign*90,3.8,7.15,15.73,1.93,.62);
    draw(hull([...slab(x-sign*.42,y,.62,4.12,6.04),...slab(x-sign*.33,y,1.08,4.16,6.7),...slab(x-sign*.33,y,1.08,4.16,7.14)]));
  }
  for (const y of [4.23,12.08,19.95,27.82,35.69]) {
    draw(bar(x-sign*.29,y,1.02,1.09,base,19.62));
  }
}
for (const x of [-3.88,.11,4.1]) opening(x,40.83,180,2.52,8.35,15.07,1.35,.49);
for (const x of [-8.67,8.82]) {
  opening(x,40.4,180,1.85,1.14,4.92,0,.4);
  opening(x,40.4,180,1.66,7.14,11.8,.82,.4);
}
// De monumentale onderbouw verbindt beide torens en het portiek.
for(const s of [-1,1]){
  const x=s*8.46;
  draw(bar(x,.23,5.96,6.31,base,20.39));
  for (const dx of [-2.26,2.26]) draw(bar(x+dx,-2.83,1.05,1.1,base,16.98));
  opening(x,-2.93,0,2.41,8.44,15.87,1.23,.5);
  opening(x,-2.93,0,2.51,1.41,7.79,0,.34);
  cornice(x,.23,5.96,6.31,16.55,.47,.59);
  cornice(x,.23,5.96,6.31,19.91,.37,.43);
}
tower(-8.43,.17,39.16);
tower(8.53,.14,39.85);
// Vier vrijstaande zuilen met plint, voet, taps toelopende schacht en kapiteel.
// De achterzijde van het hoofdgestel loopt schuin terug in de voorgevel.
draw(box(-6.64,-4.39,base,6.64,.53,.42));
for(const [x,z] of [[-5.50,16.23],[-1.85,16.23],[1.85,16.23],[5.50,16.23]]) {
  const y=-3.19;
  draw(bar(x,y,2.06,2.06,.08,1.89));
  draw(dome([x,y],[[.99,1.75],[.99,2.17],[.8,2.42],[.694,14.84],[.93,15.26],[.93,15.63]],20));
  draw(hull([...square(x,y,1.14,15.13),...square(x,y,2.14,z),...square(x,y,2.14,z+.48)]));
  draw(hull([...slab(x,y,1.97,1.96,z+.19),...slab(x,y,4.25,2.97,17.61)]));
}
draw(hull([...slab(0,.27,12.13,.53,14.28),...slab(0,-1.03,12.13,3.26,17.56)]));
draw(box(-7.23,-4.51,17.53,7.23,1.14,19.57));
cornice(0,-1.68,14.46,5.66,19.37,.42,.49);
draw(hull([-4.81,2.22].flatMap(y=>[[-7.55,y,19.65],[7.55,y,19.65],[0,y,23.09]])));
cuts.push(hull([[-5.5,19.99,23.78],[-4.34,19.99,22.07]].flatMap(([y,z,h])=>[
  [-(y < -5 ? 9.88 : 5.13),y,z],[(y < -5 ? 9.88 : 5.13),y,z],[0,y,h]
])));
draw(dome([0,-3.22],[[.84,22.31],[.84,23.71],[.59,24.67],[.52,25.64]],12));
opening(0,0,0,3.54,.18,6.58,0,.69);
for (const x of [-3.34,0,3.34]) opening(x,0,0,1.91,8.26,12.58,1.01,.44);

const model=union(built).subtract(union(cuts)).simplify(.001)
  .rotate([0,0,-34.21]).translate([-10.9,-16.05,0]);
// Eén gedeeld, in millimeters afgerond punt voor de aangrenzende vlakken.
const mesh=model.getMesh();
const solid=new Manifold({numProp:3,vertProperties:Float32Array.from(mesh.vertProperties,x=>Math.round(x*1000)/1000),triVerts:mesh.triVerts});
if(solid.status()!=="NoError" || solid.decompose().length!==1) throw Error("Controleer de aansluiting van de bouwdelen");
await writeLandmark({
  slug:"mozes-en-aaronkerk-amsterdam", title:"Mozes en Aäronkerk",
  nodes:[["building:Kerk",solid]], base,
  catalog:{
    name:"Mozes en Aäronkerk (Amsterdam)", origin:[122041.27,486825.77], xAxis:[1,0],
    groundHeight:44.427, groundSamplePoints:[[-11.621,-17.15],[-9.275,-18.738],[-13.967,-15.562],[-14.451,-15.507]],
    replacesBuildings:["NL.IMBAG.Pand.0363100012253765"],
    description:"Neoclassicistische kerk aan het Waterlooplein, met twee opengewerkte torens, een vierzuilig portiek, schilddak en lagere achterbouw.",
    realWorld:{groundNapM:1.437,highestPointM:39.85},
    sources:[
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012253765",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/6305",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6501",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_04216/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01056/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01051/equirectangular/panorama_4000.jpg"
    ],
    attribution:"Eigen reconstructie uit BAG, PDOK, AHN en gemeentelijke panoramafoto’s. Hoogtecontrole met 3DBAG, TU Delft en 3DGI, CC BY 4.0."
  }
});
