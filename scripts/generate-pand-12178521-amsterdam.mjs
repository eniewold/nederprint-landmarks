// Pand 12178521 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178521",
  origin: [121659.54,486064.93],
  groundHeight: 44.048,
  groundSamplePoints: [[3.458,1.008],[2.845,3.091],[4.072,-1.075],[4.465,1.305]],
  groundNapM: 1.058,
  parts: [
  {
    vertices: [
      [-2.437,0.229,-0.55],
      [-2.807,1.595,-0.55],
      [-3.375,3.513,-0.55],
      [0.937,4.793,-0.55],
      [3.39,-3.538,-0.55],
      [-0.967,-4.746,-0.55],
      [-2.807,1.595,2.626],
      [-2.437,0.229,2.629],
      [-3.375,3.513,2.62],
      [0.937,4.793,2.593],
      [3.39,-3.538,2.616],
      [-0.967,-4.746,2.643],
    ],
    faces: [
      [1,2,3],
      [0,4,5],
      [3,0,1],
      [0,3,4],
      [6,1,0],
      [0,7,6],
      [8,2,1],
      [1,6,8],
      [2,8,9],
      [9,3,2],
      [3,9,4],
      [10,4,9],
      [10,5,4],
      [5,10,11],
      [7,0,5],
      [5,11,7],
      [9,8,6],
      [11,10,7],
      [6,7,9],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.39,-3.539],[0.936,4.792]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,1.92,0.518]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.936,4.792],[-3.376,3.511]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.968,-4.747],[3.39,-3.539]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178521-amsterdam",
  name: "Pand 12178521 (Amsterdam)",
  description: "Pand 12178521 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
