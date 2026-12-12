// De Rijpgracht 53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012089597",
  origin: [119094.22,487798.99],
  groundHeight: 43.482,
  groundSamplePoints: [[-1.413,6.44],[-2.925,6.107],[0.099,6.772],[-1.639,7.465]],
  groundNapM: 0.492,
  parts: [
  {
    vertices: [
      [-4.147,4.448,-0.55],
      [1.9,5.778,-0.55],
      [4.137,-4.481,-0.55],
      [-1.879,-5.803,-0.55],
      [2.436,3.322,-0.55],
      [2.732,1.967,-0.55],
      [3.221,-0.276,-0.55],
      [-2.791,-1.679,-0.55],
      [-3.306,0.65,-0.55],
      [-3.609,2.021,-0.55],
      [1.9,5.778,12.684],
      [-4.147,4.448,12.716],
      [-3.609,2.021,16.987],
      [-2.791,-1.679,14.575],
      [-2.791,-1.679,12.199],
      [3.221,-0.276,12.208],
      [3.221,-0.276,14.621],
      [2.436,3.322,17.003],
      [-1.879,-5.803,12.142],
      [4.137,-4.481,12.15],
      [-3.306,0.65,14.652],
      [2.732,1.967,14.695],
    ],
    faces: [
      [9,1,4],
      [2,7,6],
      [7,2,3],
      [5,8,4],
      [1,9,0],
      [8,6,7],
      [8,9,4],
      [6,8,5],
      [0,11,10],
      [10,1,0],
      [11,0,9],
      [9,12,11],
      [13,14,15],
      [15,16,13],
      [1,10,4],
      [17,4,10],
      [18,3,2],
      [2,19,18],
      [6,15,19],
      [19,2,6],
      [20,9,8],
      [9,20,12],
      [18,7,3],
      [7,18,14],
      [14,8,7],
      [14,13,20],
      [8,14,20],
      [4,17,21],
      [21,5,4],
      [5,21,15],
      [15,6,5],
      [16,15,21],
      [10,11,12],
      [12,17,10],
      [19,15,14],
      [14,18,19],
      [20,21,17],
      [17,12,20],
      [20,13,16],
      [16,21,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.901,5.786],[-4.147,4.456]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.56,0.65],[7.57,9.73,0.65],[10.74,12.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.55,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-53-amsterdam",
  name: "De Rijpgracht 53",
  description: "De gevel aan de waterzijde is circa 6,19 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00727/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
