// Pand 12176469 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176469",
  origin: [120912.16,486655.0],
  groundHeight: 44.271,
  groundSamplePoints: [[-2.052,-2.141],[-3.057,-1.188],[-1.047,-3.095],[-2.775,-2.903]],
  groundNapM: 1.281,
  parts: [
  {
    vertices: [
      [3.12,-0.781,-0.55],
      [0.886,-3.085,-0.55],
      [-3.133,0.73,-0.55],
      [-0.839,3.057,-0.55],
      [0.886,-3.085,2.985],
      [3.12,-0.781,3.07],
      [-0.839,3.057,3.085],
      [-3.133,0.73,2.999],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.132,0.745],[0.887,-3.069]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.32,0.597]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176469-amsterdam",
  name: "Pand 12176469 (Amsterdam)",
  description: "Pand 12176469 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
