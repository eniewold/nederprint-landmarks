// Pand 12177338 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177338",
  origin: [120986.2,487965.03],
  groundHeight: 44.182,
  groundSamplePoints: [[-1.869,1.046],[-2.174,0.498],[-1.564,1.594],[-2.786,1.557]],
  groundNapM: 1.192,
  parts: [
  {
    vertices: [
      [0.069,-1.466,-0.55],
      [-1.301,-0.695,-0.55],
      [-0.079,1.498,-0.55],
      [1.3,0.722,-0.55],
      [-1.301,-0.695,2.758],
      [0.069,-1.466,2.775],
      [1.3,0.722,2.761],
      [-0.079,1.498,2.744],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.079,1.486],[-1.3,-0.707]],
    margin: 0.4,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177338-amsterdam",
  name: "Pand 12177338 (Amsterdam)",
  description: "Pand 12177338 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
