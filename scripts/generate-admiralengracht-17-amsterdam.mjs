// Admiralengracht 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065445",
  origin: [118921.03,486516.24],
  groundHeight: 43.632,
  groundSamplePoints: [[5.363,0.033],[5.6,-2.319],[5.125,2.385],[6.407,0.138]],
  groundNapM: 0.642,
  parts: [
  {
    vertices: [
      [4.495,-4.814,-0.55],
      [0.18,-5.138,-0.55],
      [-0.039,-2.399,-0.55],
      [-5.768,-2.891,-0.55],
      [-5.977,-0.822,-0.55],
      [-3.97,-0.619,-0.55],
      [-4.427,3.912,-0.55],
      [3.545,4.592,-0.55],
      [-5.768,-2.891,14.296],
      [-0.039,-2.399,14.372],
      [-4.427,3.912,14.296],
      [-3.97,-0.619,14.314],
      [0.18,-5.138,14.382],
      [4.495,-4.814,14.44],
      [3.545,4.592,14.402],
      [-5.977,-0.822,14.287],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [2,6,7],
      [7,0,2],
      [3,5,2],
      [6,2,5],
      [8,3,2],
      [2,9,8],
      [10,6,5],
      [5,11,10],
      [12,1,0],
      [0,13,12],
      [9,2,1],
      [1,12,9],
      [6,10,7],
      [14,7,10],
      [4,15,5],
      [11,5,15],
      [15,4,3],
      [3,8,15],
      [7,14,0],
      [13,0,14],
      [9,12,13],
      [15,8,11],
      [14,10,9],
      [9,13,14],
      [9,11,8],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.494,-4.806],[3.545,4.601]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.71,0.72],[3.9,5.6,0.65],[6.61,8.31,0.65],[9.32,11.02,0.65],[12.03,13.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.36,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-17-amsterdam",
  name: "Admiralengracht 17",
  description: "De gevel aan de waterzijde is circa 9,45 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00741/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
