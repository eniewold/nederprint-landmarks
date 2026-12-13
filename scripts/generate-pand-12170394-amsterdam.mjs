// Pand 12170394 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170394",
  origin: [123153.52,487421.28],
  groundHeight: 45.028,
  groundSamplePoints: [[-5.332,5.217],[-1.849,8.756],[-8.815,1.677],[-6.08,5.953]],
  groundNapM: 2.038,
  parts: [
  {
    vertices: [
      [11.337,2.83,-0.55],
      [-2.608,-11.354,-0.55],
      [-11.334,-2.799,-0.55],
      [2.597,11.358,-0.55],
      [7.125,6.94,-0.55],
      [-6.915,-7.132,-0.55],
      [7.125,6.94,6.432],
      [2.597,11.358,4.476],
      [-11.334,-2.799,4.462],
      [-6.915,-7.132,6.374],
      [-2.608,-11.354,4.472],
      [11.337,2.83,4.575],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [8,3,2],
      [3,8,7],
      [10,5,1],
      [5,10,9],
      [0,11,10],
      [10,1,0],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [9,10,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.596,11.349],[-11.335,-2.809]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.95,0.653]],
    depth: 0.41,
    arch: 0,
    crown: 4.59,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.609,-11.363],[11.337,2.82]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,3.97,0.654]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[11.337,2.82],[2.596,11.349]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.18,0.668]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-11.335,-2.809],[-2.609,-11.363]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.14,0.668]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170394-amsterdam",
  name: "Pand 12170394 (Amsterdam)",
  description: "Pand 12170394 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 7 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
