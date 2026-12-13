// Pand 12180471 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180471",
  origin: [122677.83,487717.57],
  groundHeight: 43.488,
  groundSamplePoints: [[-6.79,-1.117],[-6.302,-4.09],[-7.277,1.856],[-7.826,-1.287]],
  groundNapM: 0.498,
  parts: [
  {
    vertices: [
      [-6.432,5.056,-0.55],
      [4.484,6.847,-0.55],
      [6.433,-5.044,-0.55],
      [-4.48,-6.835,-0.55],
      [1.154,-5.91,-0.55],
      [-0.727,5.992,-0.55],
      [-0.727,5.992,6.351],
      [-6.432,5.056,4.339],
      [4.484,6.847,4.442],
      [6.433,-5.044,4.423],
      [-4.48,-6.835,4.368],
      [1.154,-5.91,6.357],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [7,0,3],
      [3,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [6,7,11],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.433,5.047],[-4.482,-6.844]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.85,0.579]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.49,
    sill: true,
    ledge: null,
  },
  {
    line: [[6.431,-5.054],[4.482,6.837]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.94,0.579]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.482,6.837],[-6.433,5.047]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,4.1,0.538]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.482,-6.844],[6.431,-5.054]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,4.11,0.538]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180471-amsterdam",
  name: "Pand 12180471 (Amsterdam)",
  description: "Pand 12180471 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
