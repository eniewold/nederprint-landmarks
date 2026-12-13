// Muiderpoort, Amsterdam. Lokaal stelsel langs de twee frontons.
// Contour en maatvoering gecontroleerd met BAG, PDOK-luchtfoto en AHN.
import { dome, hull, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.55;
const angle = 33.05;
const slug = "sarphatistraat-500-amsterdam";
const additions = [], cuts = [];
function block(x, y, w, d, z, h) {
  return hull([z,h].flatMap(level => [-1,1].flatMap(u =>
    [-1,1].map(v => [x + u*w/2, y + v*d/2, level]))));
}
function course(w, d, h, lip) {
  additions.push(hull([[w,d,h-1.22],[w+lip,d+lip,h-.48],[w+lip,d+lip,h]]
    .flatMap(([a,b,z]) => [-1,1].flatMap(u => [-1,1].map(v => [u*a/2,v*b/2,z])))));
}
// De poort staat tussen twee lagere accijnslokalen.
additions.push(block(0,0,24.38,13.43,base,10.43), block(0,-.64,14.46,17.42,base,10.73));
course(24.38,13.43,10.57,.96);
additions.push(block(0,0,13.45,13.42,9.37,13.53));
course(13.45,13.42,13.68,.88);
for (const sign of [-1,1]) {
  const edge = sign*8.71-.64;
  // Fronton en vier halfzuilen, aan de stads- en veldzijde.
  additions.push(hull([edge-sign*.035,edge-sign*4.29].flatMap(y =>
    [[-7.22,y,9.73],[7.22,y,9.73],[-7.22,y,10.77],[7.22,y,10.77],[0,y,14.24]])));
  // De kroonlijst verbindt de kapitelen en verankert het driehoekige timpaan.
  additions.push(hull([[-.045,9.24],[.53,9.97],[.53,10.68],[-.71,10.68],[-.71,9.24]]
    .flatMap(([offset,z]) => [-7.21,7.21].map(x => [x,edge+sign*offset,z]))));
  // Een tweede, ondiepe archivolt om de opening verzacht het spitsgewelf.
  const outline = [[-2.42,-.8],[2.42,-.8],[2.42,5.25],[2.05,6.31],
    [1.32,7.28],[0,8.53],[-1.32,7.28],[-2.05,6.31],[-2.42,5.25]];
  cuts.push(hull([-.42,.78].flatMap(t => outline.map(([x,z]) =>
    [x,edge+sign*t,z < 0 ? z : z+1.4*t]))));
  for (const x of [-6.21,-3.22,3.22,6.21]) {
    additions.push(dome([x,edge-sign*.08],[[.83,base],[.83,1.26],[.59,1.64],
      [.59,8.48],[.89,8.98],[.89,9.94]],16));
  }
  for (const x of [-9.64,9.64]) {
    for (const z of [1.32,6.2]) {
      cuts.push(hull([-.67,.54].flatMap(t => [-1,1].flatMap(u =>
        [[x+u*.88,sign*(6.71+t),z],[x+u*.88,sign*(6.71+t),z+2.01+1.31*t]]))));
    }
  }
  for (const y of [-3.88,0,3.88]) {
    cuts.push(hull([-.56,.61].flatMap(t => [-1,1].flatMap(u =>
      [[sign*(12.19+t),y+u*.91,1.34],[sign*(12.19+t),y+u*.91,7.88+1.31*t]]))));
  }
}
// De opening sluit boven de aanzet met twee schuine vlakken, zonder bruglaag.
cuts.push(hull([-12,12].flatMap(y => [[-1.97,y,-1],[1.97,y,-1],
  [1.97,y,5.13],[1.54,y,5.97],[0,y,7.7],[-1.54,y,5.97],[-1.97,y,5.13]])));
// Achtkant, ingesnoerde koepel, lantaarn en verdikte windvaan.
additions.push(dome([0,0],[[4.67,12],[4.67,18.62],[5.03,19.18],[5.03,19.89],
  [4.42,20.23],[3.77,20.84],[3.26,21.77],[2.51,23.34],[1.92,24.04],
  [1.64,24.42],[1.64,26.67],[1.94,27.14],[1.58,27.84],[.58,28.54],[.52,30.36]],8)
  .rotate([0,0,22.5]));
for (let k=0;k<8;k++) {
  const panel = hull([3.81,5.43].flatMap(x => [-1,1].flatMap(u =>
    [[x,u*.88,14.88],[x,u*.88,17.95+1.27*(x-4.31)]])));
  cuts.push(panel.rotate([0,0,45*k]));
}
const gate = union(additions).subtract(union(cuts)).rotate([0,0,angle])
  .translate([-.19,.28,0]).simplify(.001);
if (gate.genus() !== 0 || gate.decompose().length !== 1) throw Error("Controleer het poortgewelf");
await writeLandmark({
  slug, base, nodes: [["building:Muiderpoort", gate]],
  catalog: {
    "name": "Muiderpoort",
    "origin": [
      123141.58,
      486307.06
    ],
    "xAxis": [
      1,
      0
    ],
    "groundHeight": 45.264,
    "groundSamplePoints": [
      [
        -6.977,
        6.759
      ],
      [
        -9.039,
        5.535
      ],
      [
        -4.916,
        7.984
      ],
      [
        -8.312,
        6.117
      ]
    ],
    "replacesBuildings": [
      "NL.IMBAG.Pand.0363100012169095"
    ],
    "description": "De open doorgang tussen twee zijlokalen heeft aan beide kanten een fronton met vier halfzuilen. Boven het verhoogde midden staat een achtkant met nissen, koepel, lantaarn en verdikte bekroning. Het gewelf sluit spits voor een print zonder ondersteuning. Het nulpunt ligt op de BAG-centroïde. De assen wijzen naar het RD-oosten en -noorden. Raamdetails en ornamenten zijn vereenvoudigd voor 1:1000.",
    "realWorld": {
      "groundNapM": 2.274,
      "highestPointM": 30.36,
      "openingWidthM": 3.94
    },
    "sources": [
      "https://monumentenregister.cultureelerfgoed.nl/node/707073",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00539/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00433/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00547/equirectangular/panorama_4000.jpg",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0"
    ]
  },
});
