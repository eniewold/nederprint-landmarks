// Da Costakade 61 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160912",
  origin: [119945.38,487134.27],
  groundHeight: 44.353,
  groundSamplePoints: [[-8.664,1.593],[-9.035,0.141],[-8.294,3.044],[-9.681,1.853]],
  groundNapM: 1.363,
  parts: [
  {
    vertices: [
      [-6.614,4.16,-0.55],
      [7.865,1.711,-0.55],
      [6.87,-4.177,-0.55],
      [-8.097,-1.646,-0.55],
      [4.132,-3.714,-0.55],
      [5.641,2.088,-0.55],
      [-4.097,-2.323,-0.55],
      [-2.563,3.475,-0.55],
      [-2.563,3.475,16.332],
      [-6.614,4.16,16.248],
      [5.641,2.088,16.774],
      [5.641,2.088,13.1],
      [-2.563,3.475,16.903],
      [-8.097,-1.646,16.25],
      [-4.097,-2.323,16.332],
      [6.87,-4.177,13.211],
      [7.865,1.711,13.16],
      [4.132,-3.714,13.137],
      [4.132,-3.714,16.686],
      [-4.097,-2.323,16.816],
    ],
    faces: [
      [5,1,2],
      [6,3,0],
      [4,5,2],
      [7,6,0],
      [5,4,7],
      [6,7,4],
      [0,9,7],
      [8,7,9],
      [8,12,10],
      [5,7,11],
      [8,10,11],
      [8,11,7],
      [9,0,3],
      [3,13,9],
      [13,3,6],
      [6,14,13],
      [1,16,2],
      [15,2,16],
      [17,4,2],
      [2,15,17],
      [11,10,18],
      [18,17,11],
      [5,11,1],
      [16,1,11],
      [19,8,14],
      [8,19,12],
      [17,6,4],
      [14,18,19],
      [6,17,14],
      [18,14,17],
      [17,15,11],
      [16,11,15],
      [9,13,14],
      [14,8,9],
      [10,12,18],
      [19,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.615,4.162],[-8.097,-1.644]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.08,0.72],[4.27,6.34,0.65],[7.35,9.42,0.65],[10.43,12.5,0.65],[13.51,15.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.22,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-61-amsterdam",
  name: "Da Costakade 61",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00718/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
