// Pand 12172063 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172063",
  origin: [120636.56,488317.81],
  groundHeight: 43.097,
  groundSamplePoints: [[-0.85,3.814],[0.986,4.227],[-2.686,3.401],[-1.081,4.839]],
  groundNapM: 0.107,
  parts: [
  {
    vertices: [
      [-4.224,1.683,-0.55],
      [3.12,3.334,-0.55],
      [4.231,-1.61,-0.55],
      [-3.095,-3.342,-0.55],
      [3.12,3.334,3.116],
      [-4.224,1.683,3.176],
      [4.231,-1.61,3.122],
      [-3.095,-3.342,3.181],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[3.118,3.323],[-4.226,1.671]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.45,0.576]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.226,1.671],[-3.096,-3.353]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.5,0.56]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172063-amsterdam",
  name: "Pand 12172063 (Amsterdam)",
  description: "Pand 12172063 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
