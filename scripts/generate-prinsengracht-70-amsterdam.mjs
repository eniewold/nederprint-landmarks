// Prinsengracht 70 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173204",
  origin: [120830.59,487871.37],
  groundHeight: 43.446,
  groundSamplePoints: [[2.397,-3.55],[3.049,-2.411],[1.745,-4.689],[3.308,-4.072]],
  groundNapM: 0.456,
  parts: [
  {
    vertices: [
      [0.742,3.826,-0.55],
      [2.531,-0.594,-0.55],
      [-0.077,-5.149,-0.55],
      [-2.75,2.623,-0.55],
      [-1.143,3.177,-0.55],
      [1.17,-2.97,-0.55],
      [1.17,-2.97,15.82],
      [2.531,-0.594,12.128],
      [-0.077,-5.149,12.341],
      [-2.75,2.623,12.593],
      [-1.143,3.177,15.679],
      [0.742,3.826,12.231],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [1,7,5],
      [6,5,7],
      [5,6,8],
      [8,2,5],
      [8,3,2],
      [3,8,9],
      [3,9,4],
      [10,4,9],
      [0,11,7],
      [7,1,0],
      [4,10,11],
      [11,0,4],
      [6,9,8],
      [9,6,10],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.079,-5.157],[2.53,-0.601]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.92,0.72],[4.91,6.97,0.58],[7.97,10.04,0.58],[10.69,12.75,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.36,
    sill: true,
    ledge: 4.16,
  },
  {
    line: [[2.53,-0.601],[0.74,3.819]],
    margin: 0.38,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.54,0.58],[4.62,6.61,0.58],[7.51,9.5,0.58],[10.4,12.39,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-70-amsterdam",
  name: "Prinsengracht 70",
  description: "De gevel aan de waterzijde is circa 5,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01902/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
