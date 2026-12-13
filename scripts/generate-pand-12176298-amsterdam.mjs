// Pand 12176298 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176298",
  origin: [120961.08,488472.69],
  groundHeight: 45.326,
  groundSamplePoints: [[2.208,-2.05],[2.847,-1.361],[2.977,-2.765],[3.617,-2.076]],
  groundNapM: 2.336,
  parts: [
  {
    vertices: [
      [-2.493,-0.247,-0.55],
      [0.065,2.509,-0.55],
      [2.498,0.249,-0.55],
      [-0.062,-2.505,-0.55],
      [0.065,2.509,2.804],
      [-2.493,-0.247,2.825],
      [2.498,0.249,2.811],
      [-0.062,-2.505,2.833],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.061,-2.509],[2.498,0.246]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.14,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.498,0.246],[0.066,2.505]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.493,-0.25],[-0.061,-2.509]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176298-amsterdam",
  name: "Pand 12176298 (Amsterdam)",
  description: "Pand 12176298 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
