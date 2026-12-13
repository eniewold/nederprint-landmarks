// Kazernestraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170861",
  origin: [123274.07,486351.91],
  groundHeight: 44.165,
  groundSamplePoints: [[5.479,5.554],[4.462,6.573],[6.497,4.535],[6.222,6.296]],
  groundNapM: 1.175,
  parts: [
  {
    vertices: [
      [2.485,6.639,-0.55],
      [6.555,2.561,-0.55],
      [-2.986,-6.933,-0.55],
      [-5.102,-4.807,-0.55],
      [-4.251,-3.959,-0.55],
      [-6.198,-2.002,-0.55],
      [-2.437,-6.388,-0.55],
      [-4.291,-3.999,-0.55],
      [5.06,1.074,-0.55],
      [1.034,5.194,-0.55],
      [6.555,2.561,13.611],
      [2.485,6.639,13.736],
      [1.034,5.194,17.509],
      [-4.291,-3.999,17.741],
      [-4.291,-3.999,13.938],
      [-2.437,-6.388,14.039],
      [-2.437,-6.388,17.743],
      [-5.102,-4.807,13.873],
      [-6.198,-2.002,17.746],
      [-4.251,-3.959,17.739],
      [5.06,1.074,17.497],
      [-2.986,-6.933,13.995],
    ],
    faces: [
      [9,1,8],
      [3,6,2],
      [6,3,7],
      [4,5,9],
      [1,9,0],
      [4,6,7],
      [4,9,8],
      [6,4,8],
      [0,11,10],
      [10,1,0],
      [9,12,11],
      [11,0,9],
      [13,14,15],
      [15,16,13],
      [3,17,7],
      [14,7,17],
      [5,18,12],
      [12,9,5],
      [19,5,4],
      [5,19,18],
      [14,4,7],
      [14,13,19],
      [4,14,19],
      [15,6,8],
      [15,20,16],
      [20,15,8],
      [17,3,2],
      [2,21,17],
      [10,8,1],
      [8,10,20],
      [21,2,6],
      [6,15,21],
      [19,13,16],
      [12,18,19],
      [16,20,19],
      [12,19,20],
      [11,12,10],
      [20,10,12],
      [14,17,15],
      [21,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.555,2.561],[2.485,6.639]],
    bays: 2,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,3.83,0.57,2,0.37],[4.85,7.21,0.57,2,0],[8.23,10.59,0.57,2,0],[11.61,13.98,0.57,2,0]],
    depth: 0.41,
    bands: [4.42,14.48],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-5.102,-4.807],[-2.986,-6.933]],
    bays: 1,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,3.62,0.57,1,0.37],[4.64,6.84,0.57,1,0],[7.86,10.06,0.57,1,0],[11.08,13.28,0.57,1,0]],
    depth: 0.29,
    bands: [13.78],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-6.198,-2.002],[-4.291,-3.999]],
    bays: 1,
    margin: 0.45,
    entrance: -1,
    storeys: [[0.81,3.7,0.57,1,0.37],[4.72,7.04,0.57,1,0],[8.06,10.39,0.57,1,0],[11.41,13.73,0.57,1,0],[14.75,17.08,0.57,1,0]],
    depth: 0.29,
    bands: [17.58],
    sill: false,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "kazernestraat-12-amsterdam",
  name: "Kazernestraat 12 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 3 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00592/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003981?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00589/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00595/equirectangular/panorama_4000.jpg"],
});
