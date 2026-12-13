// Pand 12175198 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175198",
  origin: [121346.0,488217.2],
  groundHeight: 45.036,
  groundSamplePoints: [[-1.149,-2.043],[-0.658,-2.321],[-1.641,-1.765],[-1.666,-2.957]],
  groundNapM: 2.046,
  parts: [
  {
    vertices: [
      [-1.468,-0.319,-0.55],
      [-0.495,1.407,-0.55],
      [1.472,0.296,-0.55],
      [0.498,-1.429,-0.55],
      [-0.495,1.407,2.921],
      [-1.468,-0.319,2.916],
      [1.472,0.296,3.518],
      [0.498,-1.429,3.513],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.469,-0.312],[0.498,-1.423]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.41,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175198-amsterdam",
  name: "Pand 12175198 (Amsterdam)",
  description: "Pand 12175198 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
