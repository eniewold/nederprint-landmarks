// Alexanderstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012180655",
  origin: [123219.41,486343.73],
  groundHeight: 43.99,
  groundSamplePoints: [[5.423,3.571],[6.3,2.236],[4.545,4.906],[6.3,4.148]],
  groundNapM: 1.0,
  parts: [
  {
    vertices: [
      [2.536,5.5,-0.55],
      [6.045,0.159,-0.55],
      [-2.566,-5.498,-0.55],
      [-5.957,-0.283,-0.55],
      [-6.013,-0.321,-0.55],
      [-6.109,-0.181,-0.55],
      [5.412,-0.257,-0.55],
      [3.074,-1.793,-0.55],
      [-0.133,3.746,-0.55],
      [2.069,5.192,-0.55],
      [6.045,0.159,13.336],
      [2.536,5.5,13.932],
      [-6.109,-0.181,15.359],
      [-6.013,-0.321,15.358],
      [-5.957,-0.283,15.365],
      [3.074,-1.793,16.082],
      [3.074,-1.793,15.798],
      [-0.133,3.746,15.839],
      [-0.133,3.746,16.166],
      [-2.566,-5.498,15.32],
      [2.069,5.192,15.427],
      [5.412,-0.257,15.361],
    ],
    faces: [
      [9,1,6],
      [3,7,2],
      [3,4,5],
      [6,8,9],
      [1,9,0],
      [8,7,3],
      [8,3,5],
      [8,6,7],
      [0,11,10],
      [10,1,0],
      [13,5,4],
      [5,13,12],
      [13,4,3],
      [3,14,13],
      [17,18,15],
      [15,16,17],
      [19,3,2],
      [3,19,14],
      [19,2,7],
      [16,15,19],
      [19,7,16],
      [5,12,8],
      [17,8,12],
      [18,17,12],
      [8,17,20],
      [20,9,8],
      [9,20,11],
      [11,0,9],
      [10,6,1],
      [6,10,21],
      [21,7,6],
      [7,21,16],
      [19,15,14],
      [12,13,14],
      [18,14,15],
      [18,12,14],
      [11,20,10],
      [21,10,20],
      [20,17,21],
      [16,21,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.045,0.159],[2.536,5.5]],
    bays: 3,
    margin: 0.41,
    entrance: 1,
    storeys: [[0.81,3.89,0.57,3,0.37],[4.91,7.32,0.57,3,0],[8.34,10.75,0.57,3,0],[11.77,14.18,0.57,3,0]],
    depth: 0.41,
    bands: [4.48,14.68],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-6.109,-0.181],[-2.566,-5.498]],
    bays: 3,
    margin: 0.4,
    entrance: -1,
    storeys: [[0.81,4.08,0.57,3,0.37],[5.1,7.64,0.57,3,0],[8.66,11.21,0.57,3,0],[12.23,14.78,0.57,3,0]],
    depth: 0.41,
    bands: [4.67,15.28],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "alexanderstraat-2-amsterdam",
  name: "Alexanderstraat 2 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002685?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2022/12/14/TMX7316010203-002857/pano_0010_000028/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00462/equirectangular/panorama_4000.jpg"],
});
