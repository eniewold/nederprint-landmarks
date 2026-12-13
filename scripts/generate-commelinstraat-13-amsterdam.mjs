// Commelinstraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012160991",
  origin: [123480.2,486282.03],
  groundHeight: 43.354,
  groundSamplePoints: [[1.508,-9.127],[5.254,-1.797],[6.253,-1.476],[4.224,1.401]],
  groundNapM: 0.364,
  parts: [
  {
    vertices: [
      [0.874,7.385,-0.55],
      [1.064,6.825,-0.55],
      [0.874,6.76,-0.55],
      [4.995,-5.411,-0.55],
      [-0.686,-7.335,-0.55],
      [-4.998,5.394,-0.55],
      [4.65,-4.391,-0.55],
      [1.207,-6.694,-0.55],
      [1.064,6.825,15.793],
      [0.874,7.385,15.805],
      [-4.998,5.394,19.148],
      [4.995,-5.411,14.323],
      [4.65,-4.391,15.679],
      [1.207,-6.694,17.815],
      [1.207,-6.694,14.745],
      [3.696,-4.382,16.17],
      [-0.686,-7.335,18.892],
      [0.874,6.76,15.902],
    ],
    faces: [
      [6,3,7],
      [7,4,5],
      [2,0,1],
      [5,6,7],
      [0,2,5],
      [6,5,2],
      [0,9,8],
      [8,1,0],
      [5,10,9],
      [9,0,5],
      [6,12,11],
      [11,3,6],
      [13,14,15],
      [14,4,7],
      [14,13,16],
      [4,14,16],
      [11,7,3],
      [7,11,14],
      [16,5,4],
      [5,16,10],
      [2,17,12],
      [12,6,2],
      [8,2,1],
      [2,8,17],
      [11,15,14],
      [15,11,12],
      [15,12,17],
      [16,13,15],
      [9,10,17],
      [17,8,9],
      [16,15,10],
      [17,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.874,7.385],[-4.998,5.394]],
    bays: 3,
    margin: 0.31,
    entrance: 1,
    storeys: [[0.81,3.5,0.57,3,0.37],[4.52,6.69,0.57,3,0],[7.71,9.88,0.57,3,0],[10.9,13.07,0.57,3,0],[14.09,16.26,0.57,3,0]],
    depth: 0.41,
    bands: [4.09,16.76],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-0.686,-7.335],[4.995,-5.411]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.98,0.57,2,0.37],[5.0,7.48,0.57,2,0],[8.5,10.98,0.57,2,0],[12.0,14.48,0.57,2,0]],
    depth: 0.41,
    bands: [4.57,14.98],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "commelinstraat-13-amsterdam",
  name: "Commelinstraat 13 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01435/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01428/equirectangular/panorama_4000.jpg"],
});
