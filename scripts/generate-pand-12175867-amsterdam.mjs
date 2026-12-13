// Pand 12175867 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175867",
  origin: [121118.11,488556.65],
  groundHeight: 44.671,
  groundSamplePoints: [[0.278,3.183],[-0.484,3.25],[1.04,3.116],[0.371,4.229]],
  groundNapM: 1.681,
  parts: [
  {
    vertices: [
      [1.357,-1.991,-0.55],
      [-1.693,-1.721,-0.55],
      [-1.368,1.964,-0.55],
      [1.68,1.696,-0.55],
      [-1.693,-1.721,2.477],
      [1.357,-1.991,2.398],
      [1.68,1.696,2.92],
      [-1.368,1.964,2.999],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.683,1.704],[-1.364,1.973]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.23,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.689,-1.713],[1.36,-1.982]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.81,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.364,1.973],[-1.689,-1.713]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.91,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175867-amsterdam",
  name: "Pand 12175867 (Amsterdam)",
  description: "Pand 12175867 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
