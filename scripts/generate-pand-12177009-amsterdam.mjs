// Pand 12177009 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177009",
  origin: [120958.01,487634.23],
  groundHeight: 44.129,
  groundSamplePoints: [[-2.624,1.502],[-3.94,-0.798],[-1.309,3.802],[-3.536,2.023]],
  groundNapM: 1.139,
  parts: [
  {
    vertices: [
      [1.178,5.438,-0.55],
      [4.081,3.779,-0.55],
      [-1.18,-5.419,-0.55],
      [-4.083,-3.759,-0.55],
      [4.081,3.779,2.761],
      [1.178,5.438,3.735],
      [-1.18,-5.419,2.663],
      [-4.083,-3.759,3.637],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.178,5.431],[-4.083,-3.768]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.9,0.516]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.083,-3.768],[-1.18,-5.428]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.22,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.081,3.771],[1.178,5.431]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.31,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177009-amsterdam",
  name: "Pand 12177009 (Amsterdam)",
  description: "Pand 12177009 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
