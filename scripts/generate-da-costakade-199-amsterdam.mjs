// Da Costakade 199 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161818",
  origin: [120083.43,486677.88],
  groundHeight: 43.87,
  groundSamplePoints: [[-4.161,-1.791],[-3.646,-2.992],[-4.675,-0.59],[-5.126,-2.205]],
  groundNapM: 0.88,
  parts: [
  {
    vertices: [
      [-3.949,1.154,-0.55],
      [1.987,3.59,-0.55],
      [2.269,2.826,-0.55],
      [3.981,-0.982,-0.55],
      [-1.89,-3.649,-0.55],
      [-0.877,2.414,-0.55],
      [1.045,-2.316,-0.55],
      [1.987,3.59,13.683],
      [-0.877,2.414,17.022],
      [2.269,2.826,13.71],
      [-3.949,1.154,13.287],
      [-1.89,-3.649,13.388],
      [3.981,-0.982,13.54],
      [1.045,-2.316,17.014],
    ],
    faces: [
      [5,1,2],
      [2,3,6],
      [6,4,0],
      [6,5,2],
      [5,6,0],
      [5,8,7],
      [7,1,5],
      [1,7,2],
      [9,2,7],
      [0,10,5],
      [8,5,10],
      [10,0,4],
      [4,11,10],
      [2,9,12],
      [12,3,2],
      [12,6,3],
      [6,12,13],
      [11,4,6],
      [6,13,11],
      [7,8,9],
      [13,12,9],
      [13,9,8],
      [10,13,8],
      [13,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.949,1.142],[-1.891,-3.661]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.08,0.72],[4.6,6.78,0.58],[8.08,10.26,0.58],[11.08,13.26,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.86,
    sill: true,
    ledge: 4.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-199-amsterdam",
  name: "Da Costakade 199",
  description: "De gevel aan de waterzijde is circa 5,23 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00738/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
