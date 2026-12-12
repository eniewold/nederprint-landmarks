// Da Costakade 203 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157022",
  origin: [120100.32,486637.41],
  groundHeight: 43.849,
  groundSamplePoints: [[-4.209,-1.792],[-3.679,-3.062],[-4.739,-0.522],[-5.178,-2.196]],
  groundNapM: 0.859,
  parts: [
  {
    vertices: [
      [-1.902,-3.815,-0.55],
      [-4.022,1.265,-0.55],
      [1.842,3.79,-0.55],
      [3.361,0.396,-0.55],
      [4.046,-1.229,-0.55],
      [-1.792,-3.755,-0.55],
      [0.994,-2.55,-0.55],
      [-1.083,2.531,-0.55],
      [-1.083,2.531,17.14],
      [-4.022,1.265,13.91],
      [-1.902,-3.815,13.939],
      [-1.792,-3.755,14.065],
      [1.842,3.79,13.886],
      [4.046,-1.229,13.733],
      [3.361,0.396,13.756],
      [0.994,-2.55,17.129],
    ],
    faces: [
      [3,4,6],
      [5,0,1],
      [3,7,2],
      [7,3,6],
      [6,5,1],
      [7,6,1],
      [1,9,7],
      [8,7,9],
      [9,1,0],
      [0,10,9],
      [10,0,5],
      [5,11,10],
      [7,8,12],
      [12,2,7],
      [3,14,13],
      [13,4,3],
      [13,6,4],
      [6,13,15],
      [2,12,14],
      [14,3,2],
      [11,5,6],
      [6,15,11],
      [15,13,14],
      [12,8,14],
      [15,14,8],
      [9,10,11],
      [15,8,9],
      [9,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.023,1.268],[-1.903,-3.812]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.97,0.72],[5.05,7.36,0.58],[8.26,10.56,0.58],[11.46,13.77,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.41,
    sill: true,
    ledge: 4.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-203-amsterdam",
  name: "Da Costakade 203",
  description: "De gevel aan de waterzijde is circa 5,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01531/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
