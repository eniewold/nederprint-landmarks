// Pand 12167666 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167666",
  origin: [120968.64,487644.59],
  groundHeight: 44.14,
  groundSamplePoints: [[3.259,-1.867],[4.865,0.941],[1.654,-4.675],[4.171,-2.388]],
  groundNapM: 1.15,
  parts: [
  {
    vertices: [
      [-1.123,-6.806,-0.55],
      [-5.308,-4.414,-0.55],
      [1.116,6.819,-0.55],
      [5.3,4.427,-0.55],
      [3.226,5.611,-0.55],
      [-3.218,-5.609,-0.55],
      [-3.218,-5.609,5.421],
      [-1.123,-6.806,3.781],
      [1.116,6.819,3.688],
      [-5.308,-4.414,3.682],
      [5.3,4.427,3.821],
      [3.226,5.611,5.445],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [7,5,0],
      [5,7,6],
      [9,2,1],
      [2,9,8],
      [9,1,5],
      [5,6,9],
      [3,10,7],
      [7,0,3],
      [4,11,10],
      [10,3,4],
      [2,8,4],
      [11,4,8],
      [6,7,11],
      [10,11,7],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.124,-6.813],[5.299,4.419]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.47,0.532]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.11,
    sill: true,
    ledge: null,
  },
  {
    line: [[5.299,4.419],[1.115,6.812]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.49,0.523]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167666-amsterdam",
  name: "Pand 12167666 (Amsterdam)",
  description: "Pand 12167666 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
