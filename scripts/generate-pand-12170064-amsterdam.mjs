// Pand 12170064 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170064",
  origin: [120494.47,486881.2],
  groundHeight: 43.762,
  groundSamplePoints: [[-1.573,2.881],[-2.634,2.298],[-0.512,3.464],[-2.079,3.801]],
  groundNapM: 0.772,
  parts: [
  {
    vertices: [
      [-3.044,0.528,-0.55],
      [1.199,2.86,-0.55],
      [3.042,-0.584,-0.55],
      [-1.24,-2.847,-0.55],
      [1.199,2.86,3.308],
      [-3.044,0.528,3.268],
      [3.042,-0.584,3.257],
      [-1.24,-2.847,3.218],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.199,2.864],[-3.045,0.532]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.59,0.526]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.241,-2.843],[3.041,-0.58]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.55,0.526]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170064-amsterdam",
  name: "Pand 12170064 (Amsterdam)",
  description: "Pand 12170064 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
