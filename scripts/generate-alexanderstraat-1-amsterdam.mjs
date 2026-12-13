// Alexanderstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170659",
  origin: [123216.5,486349.47],
  groundHeight: 44.546,
  groundSamplePoints: [[-6.069,-3.978],[-5.198,-5.317],[-6.941,-2.639],[-6.95,-4.551]],
  groundNapM: 1.556,
  parts: [
  {
    vertices: [
      [3.159,5.902,-0.55],
      [6.668,0.561,-0.55],
      [-3.199,-5.921,-0.55],
      [-3.295,-5.781,-0.55],
      [-3.239,-5.743,-0.55],
      [-6.685,-0.564,-0.55],
      [3.36,-1.611,-0.55],
      [-2.315,-5.34,-0.55],
      [-6.104,-0.183,-0.55],
      [-0.145,3.731,-0.55],
      [6.668,0.561,13.977],
      [3.159,5.902,14.003],
      [-0.145,3.731,15.321],
      [-6.104,-0.183,13.1],
      [-6.104,-0.183,14.441],
      [-3.239,-5.743,11.632],
      [-3.295,-5.781,11.522],
      [-3.199,-5.921,11.518],
      [-6.685,-0.564,11.97],
      [-2.315,-5.34,13.237],
      [3.36,-1.611,15.297],
      [-2.315,-5.34,14.459],
    ],
    faces: [
      [9,1,6],
      [4,2,3],
      [4,5,8],
      [1,9,0],
      [2,4,7],
      [7,9,6],
      [8,7,4],
      [9,7,8],
      [0,11,10],
      [10,1,0],
      [9,12,11],
      [11,0,9],
      [13,14,12],
      [9,8,13],
      [13,12,9],
      [3,16,4],
      [15,4,16],
      [17,3,2],
      [3,17,16],
      [5,18,8],
      [13,8,18],
      [15,5,4],
      [5,15,18],
      [17,2,7],
      [7,19,17],
      [10,6,1],
      [6,10,20],
      [14,13,19],
      [19,21,14],
      [19,7,6],
      [19,20,21],
      [20,19,6],
      [11,12,10],
      [20,10,12],
      [19,13,18],
      [15,16,17],
      [19,18,15],
      [15,17,19],
      [12,14,21],
      [21,20,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.159,5.902],[-6.685,-0.564]],
    bays: 5,
    margin: 0.42,
    entrance: 2,
    storeys: [[0.81,3.83,0.57,5,0.37],[4.85,7.22,0.57,5,0],[8.24,10.6,0.57,5,0],[11.62,13.98,0.57,5,0]],
    depth: 0.41,
    bands: [4.42,14.48],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-6.685,-0.564],[-3.199,-5.921]],
    bays: 3,
    margin: 0.41,
    entrance: -1,
    storeys: [[0.81,3.19,0.57,3,0.37],[4.21,6.09,0.57,3,0],[7.11,8.98,0.57,3,0],[10.0,11.88,0.57,3,0]],
    depth: 0.41,
    bands: [3.78,12.38],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[6.668,0.561],[3.159,5.902]],
    bays: 3,
    margin: 0.41,
    entrance: -1,
    storeys: [[0.81,3.68,0.57,3,0.37],[4.7,6.95,0.57,3,0],[7.97,10.21,0.57,3,0],[11.23,13.48,0.57,3,0]],
    depth: 0.41,
    bands: [4.27,13.98],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "alexanderstraat-1-amsterdam",
  name: "Alexanderstraat 1 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002685?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2022/12/14/TMX7316010203-002857/pano_0010_000028/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00462/equirectangular/panorama_4000.jpg"],
});
