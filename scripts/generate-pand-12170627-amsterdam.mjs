// Pand 12170627 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170627",
  origin: [122447.81,487206.68],
  groundHeight: 44.491,
  groundSamplePoints: [[-2.003,-3.603],[-3.342,-2.858],[-0.663,-4.347],[-2.513,-4.521]],
  groundNapM: 1.501,
  parts: [
  {
    vertices: [
      [1.333,-3.927,-0.55],
      [-4.025,-0.949,-0.55],
      [-1.354,3.914,-0.55],
      [4.036,0.893,-0.55],
      [2.826,-1.264,-0.55],
      [-2.648,1.559,-0.55],
      [4.036,0.893,8.673],
      [-1.354,3.914,8.396],
      [2.826,-1.264,9.998],
      [-2.648,1.559,9.836],
      [-4.025,-0.949,7.72],
      [1.333,-3.927,7.739],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,4],
      [8,4,6],
      [7,2,5],
      [5,9,7],
      [10,5,1],
      [5,10,9],
      [10,1,0],
      [0,11,10],
      [4,8,11],
      [11,0,4],
      [6,7,8],
      [9,8,7],
      [9,10,11],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.026,-0.934],[1.332,-3.912]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.34,0.642],[5.42,7.44,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.035,0.908],[-1.354,3.928]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.64,0.645],[5.72,8.04,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.354,3.928],[-4.026,-0.934]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.54,0.597],[5.62,7.85,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170627-amsterdam",
  name: "Pand 12170627 (Amsterdam)",
  description: "Pand 12170627 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
