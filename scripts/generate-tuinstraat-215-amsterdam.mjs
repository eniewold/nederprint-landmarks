// Tuinstraat 215 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174542",
  origin: [120420.37,487719.65],
  groundHeight: 43.699,
  groundSamplePoints: [[-1.288,3.916],[-0.406,4.22],[-2.171,3.612],[-1.63,4.909]],
  groundNapM: 0.709,
  parts: [
  {
    vertices: [
      [-2.61,2.022,-0.55],
      [0.92,3.237,-0.55],
      [2.723,-1.94,-0.55],
      [-1.039,-3.25,-0.55],
      [2.277,-0.659,-0.55],
      [-1.437,-1.912,-0.55],
      [-1.97,-0.125,-0.55],
      [1.66,1.112,-0.55],
      [1.66,1.112,8.087],
      [0.92,3.237,5.408],
      [2.277,-0.659,5.823],
      [-1.437,-1.912,5.845],
      [-1.039,-3.25,5.764],
      [-2.61,2.022,5.429],
      [-1.97,-0.125,8.095],
      [2.723,-1.94,5.743],
    ],
    faces: [
      [5,2,3],
      [7,6,0],
      [0,1,7],
      [2,5,4],
      [4,6,7],
      [6,4,5],
      [1,9,7],
      [8,7,9],
      [7,8,10],
      [10,4,7],
      [12,5,3],
      [5,12,11],
      [13,0,6],
      [6,14,13],
      [0,13,9],
      [9,1,0],
      [15,3,2],
      [3,15,12],
      [4,10,15],
      [15,2,4],
      [11,6,5],
      [6,11,14],
      [14,8,9],
      [9,13,14],
      [11,12,15],
      [15,10,11],
      [8,11,10],
      [11,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.916,3.247],[-2.614,2.032]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.09,0.72],[4.17,5.35,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 5.99,
    sill: true,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-215-amsterdam",
  name: "Tuinstraat 215 (Amsterdam)",
  description: "Tuinstraat 215 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
