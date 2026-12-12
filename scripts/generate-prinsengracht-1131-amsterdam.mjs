// Prinsengracht 1131 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182458",
  origin: [121926.92,486218.44],
  groundHeight: 44.224,
  groundSamplePoints: [[1.81,-6.034],[2.856,-5.72],[2.113,-7.04],[3.159,-6.725]],
  groundNapM: 1.234,
  parts: [
  {
    vertices: [
      [-3.504,4.123,-0.55],
      [0.682,5.371,-0.55],
      [3.513,-4.112,-0.55],
      [-0.672,-5.37,-0.55],
      [-3.157,2.96,-0.55],
      [1.167,3.747,-0.55],
      [-3.504,4.123,10.875],
      [-3.157,2.96,11.035],
      [-1.298,3.04,13.873],
      [-1.298,3.04,11.213],
      [-3.157,2.96,13.83],
      [1.167,3.747,13.927],
      [1.167,3.747,11.384],
      [3.513,-4.112,14.02],
      [0.682,5.371,11.162],
      [-0.672,-5.37,13.929],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [6,0,4],
      [4,7,6],
      [7,10,9],
      [8,9,10],
      [9,8,12],
      [11,12,8],
      [12,11,13],
      [2,5,12],
      [12,13,2],
      [0,6,1],
      [14,1,6],
      [15,3,2],
      [2,13,15],
      [1,14,5],
      [12,5,14],
      [7,4,3],
      [7,15,10],
      [15,7,3],
      [7,9,6],
      [14,6,9],
      [12,14,9],
      [13,11,8],
      [10,15,8],
      [13,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.671,-5.371],[3.513,-4.112]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.81,0.72],[4.89,7.08,0.58],[7.98,10.17,0.58],[11.07,13.27,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.91,
    sill: true,
    ledge: 4.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-1131-amsterdam",
  name: "Prinsengracht 1131",
  description: "De gevel aan de waterzijde is circa 4,37 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01436/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
