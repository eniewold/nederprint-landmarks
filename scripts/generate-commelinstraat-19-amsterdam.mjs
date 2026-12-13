// Commelinstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012159015",
  origin: [123498.36,486287.84],
  groundHeight: 42.849,
  groundSamplePoints: [[-1.005,7.892],[-1.342,8.886],[-2.51,7.382],[-2.846,8.377]],
  groundNapM: -0.141,
  parts: [
  {
    vertices: [
      [-5.089,5.084,-0.55],
      [0.93,7.122,-0.55],
      [5.136,-5.291,-0.55],
      [4.435,-5.541,-0.55],
      [4.335,-5.291,-0.55],
      [-0.964,-7.091,-0.55],
      [0.93,7.122,18.106],
      [-5.089,5.084,18.082],
      [-0.964,-7.091,18.306],
      [4.335,-5.291,18.326],
      [4.435,-5.541,18.331],
      [5.136,-5.291,18.334],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [8,5,4],
      [4,9,8],
      [9,4,3],
      [3,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,2],
      [11,2,6],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.93,7.122],[-5.089,5.084]],
    bays: 3,
    margin: 0.39,
    entrance: 1,
    storeys: [[0.81,3.8,0.57,3,0.37],[4.82,7.22,0.57,3,0],[8.24,10.64,0.57,3,0],[11.66,14.06,0.57,3,0],[15.08,17.48,0.57,3,0]],
    depth: 0.41,
    bands: [4.39,17.98],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-0.964,-7.091],[4.335,-5.291]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.85,0.57,2,0.37],[4.87,7.3,0.57,2,0],[8.32,10.76,0.57,2,0],[11.78,14.22,0.57,2,0],[15.24,17.68,0.57,2,0]],
    depth: 0.41,
    bands: [4.44,18.18],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "commelinstraat-19-amsterdam",
  name: "Commelinstraat 19 (Amsterdam)",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_09-39-19_01432/equirectangular/panorama_4000.jpg"],
});
