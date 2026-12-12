// De Rijpgracht 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012096832",
  origin: [119209.99,487824.41],
  groundHeight: 43.545,
  groundSamplePoints: [[-1.424,6.479],[0.086,6.811],[-2.934,6.147],[-1.649,7.504]],
  groundNapM: 0.555,
  parts: [
  {
    vertices: [
      [4.154,-4.497,-0.55],
      [-1.886,-5.825,-0.55],
      [-4.154,4.488,-0.55],
      [1.886,5.816,-0.55],
      [3.243,-0.356,-0.55],
      [-2.858,-1.41,-0.55],
      [2.505,3.001,-0.55],
      [-3.523,1.619,-0.55],
      [-3.523,1.619,16.781],
      [-2.858,-1.41,12.251],
      [-2.858,-1.41,14.619],
      [-1.886,-5.825,12.115],
      [1.886,5.816,13.097],
      [-4.154,4.488,13.038],
      [2.505,3.001,16.77],
      [4.154,-4.497,12.161],
      [3.243,-0.356,12.289],
      [3.243,-0.356,14.373],
    ],
    faces: [
      [2,3,6],
      [4,0,1],
      [6,5,7],
      [7,2,6],
      [5,4,1],
      [4,5,6],
      [9,7,5],
      [9,10,8],
      [7,9,8],
      [11,5,1],
      [5,11,9],
      [2,13,3],
      [12,3,13],
      [3,12,6],
      [14,6,12],
      [11,1,0],
      [0,15,11],
      [17,9,16],
      [9,17,10],
      [6,14,16],
      [16,4,6],
      [17,16,14],
      [13,2,7],
      [7,8,13],
      [4,16,15],
      [15,0,4],
      [8,10,14],
      [17,14,10],
      [14,12,8],
      [13,8,12],
      [9,11,16],
      [15,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.886,5.824],[-4.154,4.496]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.59,3.29,0.72],[4.15,6.34,0.65],[7.35,9.55,0.65],[10.56,12.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.67,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-23-amsterdam",
  name: "De Rijpgracht 23",
  description: "De gevel aan de waterzijde is circa 6,18 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00752/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
