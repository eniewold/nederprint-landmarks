// Pand 12176476 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176476",
  origin: [120902.23,486669.4],
  groundHeight: 43.922,
  groundSamplePoints: [[2.214,2.418],[3.37,1.358],[1.057,3.477],[2.923,3.192]],
  groundNapM: 0.932,
  parts: [
  {
    vertices: [
      [-3.609,0.7,-0.55],
      [-1.011,3.526,-0.55],
      [3.614,-0.713,-0.55],
      [1.01,-3.552,-0.55],
      [-1.011,3.526,3.166],
      [-3.609,0.7,3.06],
      [3.614,-0.713,3.16],
      [1.01,-3.552,3.054],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[3.614,-0.697],[-1.011,3.542]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.47,0.651]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.011,-3.536],[3.614,-0.697]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.4,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.011,3.542],[-3.609,0.715]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.4,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176476-amsterdam",
  name: "Pand 12176476 (Amsterdam)",
  description: "Pand 12176476 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
