// Pand 12180913 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180913",
  origin: [122056.15,486368.13],
  groundHeight: 43.629,
  groundSamplePoints: [[2.986,0.93],[2.557,2.295],[3.414,-0.435],[3.987,1.244]],
  groundNapM: 0.639,
  parts: [
  {
    vertices: [
      [2.554,-2.203,-0.55],
      [-0.881,-3.245,-0.55],
      [-2.54,2.231,-0.55],
      [0.84,3.256,-0.55],
      [-0.881,-3.245,3.262],
      [2.554,-2.203,2.989],
      [0.84,3.256,3.218],
      [-2.54,2.231,3.487],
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
    line: [[2.554,-2.204],[0.841,3.256]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.39,0.612]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.54,2.231],[-0.881,-3.245]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.612]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.881,-3.245],[2.554,-2.204]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.39,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180913-amsterdam",
  name: "Pand 12180913 (Amsterdam)",
  description: "Pand 12180913 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
