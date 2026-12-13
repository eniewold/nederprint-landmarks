// Pand 12167814 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167814",
  origin: [120983.98,488452.91],
  groundHeight: 45.271,
  groundSamplePoints: [[-3.409,-3.564],[-2.206,-4.676],[-4.612,-2.452],[-4.122,-4.335]],
  groundNapM: 2.281,
  parts: [
  {
    vertices: [
      [-0.086,-4.792,-0.55],
      [-4.897,-0.346,-0.55],
      [-1.64,3.18,-0.55],
      [-0.082,1.739,-0.55],
      [2.605,4.648,-0.55],
      [4.761,2.653,-0.55],
      [2.073,-0.253,-0.55],
      [3.172,-1.268,-0.55],
      [-4.897,-0.346,2.845],
      [-0.086,-4.792,2.94],
      [2.605,4.648,2.881],
      [-0.082,1.739,2.878],
      [4.761,2.653,2.924],
      [-1.64,3.18,2.847],
      [3.172,-1.268,2.943],
      [2.073,-0.253,2.921],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,0],
      [1,3,0],
      [3,5,6],
      [6,0,3],
      [8,1,0],
      [0,9,8],
      [11,4,3],
      [4,11,10],
      [4,10,5],
      [12,5,10],
      [2,13,3],
      [11,3,13],
      [8,2,1],
      [2,8,13],
      [7,14,9],
      [9,0,7],
      [6,15,7],
      [14,7,15],
      [5,12,15],
      [15,6,5],
      [9,14,15],
      [13,8,11],
      [12,10,11],
      [9,11,8],
      [15,12,11],
      [11,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.898,-0.349],[-0.087,-4.796]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.18,0.669]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.073,-0.257],[4.761,2.65]],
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
];

await canalBuilding(survey, facades, {
  slug: "pand-12167814-amsterdam",
  name: "Pand 12167814 (Amsterdam)",
  description: "Pand 12167814 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
