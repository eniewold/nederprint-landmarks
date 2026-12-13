// Pand 12172854 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172854",
  origin: [120829.19,488078.35],
  groundHeight: 43.414,
  groundSamplePoints: [[-0.729,2.505],[0.584,2.886],[-2.041,2.124],[-1.022,3.513]],
  groundNapM: 0.424,
  parts: [
  {
    vertices: [
      [2.977,-0.437,-0.55],
      [-2.273,-1.962,-0.55],
      [-2.977,0.459,-0.55],
      [2.273,1.983,-0.55],
      [-2.273,-1.962,2.469],
      [2.977,-0.437,2.551],
      [2.273,1.983,2.625],
      [-2.977,0.459,2.543],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[2.273,1.971],[-2.977,0.446]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.87,0.59]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.274,-1.974],[2.976,-0.449]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.82,0.59]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172854-amsterdam",
  name: "Pand 12172854 (Amsterdam)",
  description: "Pand 12172854 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
