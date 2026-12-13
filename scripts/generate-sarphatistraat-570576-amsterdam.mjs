// Sarphatistraat 570–576 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012180672",
  origin: [123236.94,486375.15],
  groundHeight: 44.495,
  groundSamplePoints: [[-5.103,6.12],[-6.23,5.011],[-3.975,7.229],[-5.839,6.869]],
  groundNapM: 1.505,
  parts: [
  {
    vertices: [
      [-6.415,2.939,-0.55],
      [-1.904,7.375,-0.55],
      [6.859,-1.532,-0.55],
      [0.582,-7.707,-0.55],
      [-5.692,3.65,-0.55],
      [5.818,-0.475,-0.55],
      [2.014,-6.298,-0.55],
      [1.648,-6.658,-0.55],
      [-1.904,7.375,15.503],
      [-5.692,3.65,13.04],
      [-5.692,3.65,15.303],
      [5.818,-0.475,15.521],
      [-6.415,2.939,13.007],
      [0.582,-7.707,12.986],
      [1.648,-6.658,13.034],
      [6.859,-1.532,12.671],
      [5.818,-0.475,16.742],
      [2.014,-6.298,15.268],
      [2.014,-6.298,12.814],
      [4.554,-2.41,15.437],
      [1.648,-6.658,15.249],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [7,3,0],
      [6,4,5],
      [0,6,7],
      [6,0,4],
      [9,10,8],
      [1,4,9],
      [9,8,1],
      [1,8,5],
      [11,5,8],
      [13,0,3],
      [0,13,12],
      [13,3,7],
      [7,14,13],
      [11,16,15],
      [2,5,15],
      [11,15,5],
      [18,19,17],
      [16,11,19],
      [15,6,2],
      [6,15,18],
      [0,12,4],
      [9,4,12],
      [18,7,6],
      [14,17,20],
      [7,18,14],
      [17,14,18],
      [20,9,14],
      [9,20,10],
      [19,15,16],
      [15,19,18],
      [12,13,14],
      [14,9,12],
      [11,8,19],
      [17,19,10],
      [10,20,17],
      [10,19,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.582,-7.707],[6.859,-1.532]],
    bays: 4,
    margin: 0.42,
    entrance: 2,
    storeys: [[0.81,3.64,0.57,4,0.37],[4.66,6.87,0.57,4,0],[7.89,10.11,0.57,4,0],[11.13,13.34,0.57,4,0]],
    depth: 0.41,
    bands: [4.23,13.84],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-1.904,7.375],[-6.415,2.939]],
    bays: 3,
    margin: 0.37,
    entrance: -1,
    storeys: [[0.81,4.02,0.57,3,0.37],[5.04,7.54,0.57,3,0],[8.56,11.06,0.57,3,0],[12.08,14.59,0.57,3,0]],
    depth: 0.41,
    bands: [4.61,15.09],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "sarphatistraat-570576-amsterdam",
  name: "Sarphatistraat 570–576",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00468/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00465/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00626/equirectangular/panorama_4000.jpg"],
});
