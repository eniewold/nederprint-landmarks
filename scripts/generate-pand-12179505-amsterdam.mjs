// Pand 12179505 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179505",
  origin: [121366.27,485814.03],
  groundHeight: 43.98,
  groundSamplePoints: [[-3.41,0.344],[-3.254,1.901],[-3.567,-1.213],[-4.455,0.449]],
  groundNapM: 0.99,
  parts: [
  {
    vertices: [
      [1.746,-3.318,-0.55],
      [-2.38,-2.903,-0.55],
      [-1.754,3.325,-0.55],
      [2.373,2.91,-0.55],
      [-2.38,-2.903,2.896],
      [1.746,-3.318,2.878],
      [2.373,2.91,2.942],
      [-1.754,3.325,2.96],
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
    line: [[-1.754,3.323],[-2.38,-2.905]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.23,0.651]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.746,-3.32],[2.372,2.908]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.21,0.651]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.372,2.908],[-1.754,3.323]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.26,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.38,-2.905],[1.746,-3.32]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.21,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179505-amsterdam",
  name: "Pand 12179505 (Amsterdam)",
  description: "Pand 12179505 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
