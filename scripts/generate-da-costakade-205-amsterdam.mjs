// Da Costakade 205 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166311",
  origin: [120102.49,486632.4],
  groundHeight: 43.839,
  groundSamplePoints: [[-4.13,-1.82],[-3.592,-3.097],[-4.669,-0.543],[-5.098,-2.228]],
  groundNapM: 0.849,
  parts: [
  {
    vertices: [
      [-3.962,1.254,-0.55],
      [1.876,3.78,-0.55],
      [3.971,-1.185,-0.55],
      [-1.809,-3.853,-0.55],
      [-0.623,-3.306,-0.55],
      [-1.159,2.467,-0.55],
      [1.715,-2.226,-0.55],
      [-1.159,2.467,17.174],
      [-3.962,1.254,14.019],
      [1.876,3.78,13.744],
      [3.971,-1.185,13.639],
      [-1.809,-3.853,14.068],
      [1.715,-2.226,16.213],
      [1.715,-2.226,13.477],
      [-0.623,-3.306,13.343],
      [-0.623,-3.306,15.417],
      [-0.803,-2.366,15.093],
      [-0.803,-2.366,15.615],
      [-0.109,-1.089,16.779],
      [0.869,-0.836,16.493],
      [0.149,-0.758,17.156],
    ],
    faces: [
      [4,3,0],
      [6,5,1],
      [1,2,6],
      [5,4,0],
      [4,5,6],
      [0,8,5],
      [7,5,8],
      [5,7,9],
      [9,1,5],
      [1,9,10],
      [10,2,1],
      [8,0,3],
      [3,11,8],
      [13,6,2],
      [13,10,12],
      [10,13,2],
      [14,4,6],
      [6,13,14],
      [16,17,15],
      [15,14,16],
      [16,18,17],
      [13,12,19],
      [14,3,4],
      [14,15,11],
      [3,14,11],
      [18,19,20],
      [19,18,16],
      [16,14,13],
      [19,16,13],
      [10,9,19],
      [19,12,10],
      [7,20,19],
      [7,19,9],
      [7,8,18],
      [18,20,7],
      [11,15,17],
      [18,8,17],
      [11,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.963,1.258],[-1.81,-3.85]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.01,0.72],[5.09,7.43,0.58],[8.33,10.66,0.58],[11.56,13.9,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.54,
    sill: true,
    ledge: 4.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-205-amsterdam",
  name: "Da Costakade 205",
  description: "De gevel aan de waterzijde is circa 5,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01530/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
