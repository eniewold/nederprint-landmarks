// Pand 12177594 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177594",
  origin: [120980.49,486569.39],
  groundHeight: 43.704,
  groundSamplePoints: [[-2.808,2.637],[-0.815,4.764],[-4.802,0.51],[-3.574,3.355]],
  groundNapM: 0.714,
  parts: [
  {
    vertices: [
      [-4.961,-2.363,-0.55],
      [2.515,5.622,-0.55],
      [5.81,2.532,-0.55],
      [-2.17,-5.981,-0.55],
      [-5.81,-2.555,-0.55],
      [-5.321,-2.032,-0.55],
      [-1.639,-5.416,-0.55],
      [-5.81,-2.555,20.892],
      [-2.17,-5.981,20.767],
      [-1.639,-5.416,3.332],
      [-1.639,-5.416,19.912],
      [-4.961,-2.363,3.302],
      [-4.961,-2.363,20.085],
      [5.81,2.532,3.271],
      [2.515,5.622,3.24],
      [-5.321,-2.032,20.104],
    ],
    faces: [
      [6,1,2],
      [0,6,3],
      [0,4,5],
      [1,6,0],
      [4,0,3],
      [8,4,3],
      [4,8,7],
      [9,10,8],
      [3,6,9],
      [9,8,3],
      [11,12,10],
      [10,9,11],
      [1,14,2],
      [13,2,14],
      [15,5,4],
      [4,7,15],
      [2,13,6],
      [9,6,13],
      [5,15,11],
      [11,0,5],
      [12,11,15],
      [14,1,0],
      [0,11,14],
      [8,10,12],
      [15,7,12],
      [8,12,7],
      [9,13,14],
      [14,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.164,5.967],[-5.81,-2.54]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.57,0.564]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.17,-5.967],[5.811,2.546]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.6,0.564]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177594-amsterdam",
  name: "Pand 12177594 (Amsterdam)",
  description: "Pand 12177594 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
