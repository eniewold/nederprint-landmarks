// Pand 12173604 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173604",
  origin: [120722.52,487222.72],
  groundHeight: 43.655,
  groundSamplePoints: [[3.802,-0.233],[3.714,-1.658],[3.89,1.193],[4.85,-0.297]],
  groundNapM: 0.665,
  parts: [
  {
    vertices: [
      [2.281,-2.985,-0.55],
      [-2.634,-2.683,-0.55],
      [-2.282,3.019,-0.55],
      [2.632,2.716,-0.55],
      [-2.634,-2.683,2.857],
      [2.281,-2.985,2.811],
      [2.632,2.716,3.021],
      [-2.282,3.019,3.067],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.279,-3.0],[2.631,2.701]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.18,0.611]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.631,2.701],[-2.283,3.005]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.34,0.535]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173604-amsterdam",
  name: "Pand 12173604 (Amsterdam)",
  description: "Pand 12173604 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
