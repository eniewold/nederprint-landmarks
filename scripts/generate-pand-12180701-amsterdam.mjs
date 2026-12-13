// Pand 12180701 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180701",
  origin: [123230.07,487045.0],
  groundHeight: 44.249,
  groundSamplePoints: [[2.119,-2.125],[2.783,-1.462],[1.456,-2.788],[2.861,-2.868]],
  groundNapM: 1.259,
  parts: [
  {
    vertices: [
      [0.162,2.503,-0.55],
      [2.493,0.166,-0.55],
      [-0.161,-2.485,-0.55],
      [-2.491,-0.146,-0.55],
      [-0.161,-2.485,3.303],
      [2.493,0.166,3.303],
      [-2.491,-0.146,3.339],
      [0.162,2.503,3.339],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [6,7,3],
      [0,3,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.162,-2.495],[2.493,0.156]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.63,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.162,2.493],[-2.491,-0.157]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.66,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.491,-0.157],[-0.162,-2.495]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.63,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.493,0.156],[0.162,2.493]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.63,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180701-amsterdam",
  name: "Pand 12180701 (Amsterdam)",
  description: "Pand 12180701 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
