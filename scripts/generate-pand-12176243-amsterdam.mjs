// Pand 12176243 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176243",
  origin: [121090.45,486463.38],
  groundHeight: 43.593,
  groundSamplePoints: [[2.134,2.249],[1.044,3.287],[3.224,1.211],[2.858,3.01]],
  groundNapM: 0.603,
  parts: [
  {
    vertices: [
      [3.383,-0.818,-0.55],
      [0.969,-3.353,-0.55],
      [-3.392,0.798,-0.55],
      [-0.978,3.333,-0.55],
      [0.969,-3.353,2.947],
      [3.383,-0.818,2.904],
      [-0.978,3.333,3.012],
      [-3.392,0.798,3.055],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.383,-0.804],[-0.977,3.347]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.25,0.634]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.977,3.347],[-3.391,0.812]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.34,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.969,-3.339],[3.383,-0.804]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.24,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.391,0.812],[0.969,-3.339]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.28,0.634]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176243-amsterdam",
  name: "Pand 12176243 (Amsterdam)",
  description: "Pand 12176243 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
