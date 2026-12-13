// Pand 12168070 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168070",
  origin: [121168.07,487947.32],
  groundHeight: 43.772,
  groundSamplePoints: [[-2.263,-4.039],[1.024,-5.874],[-5.551,-2.204],[-2.775,-4.956]],
  groundNapM: 0.782,
  parts: [
  {
    vertices: [
      [-8.179,0.803,-0.55],
      [-4.979,6.523,-0.55],
      [8.171,-0.816,-0.55],
      [7.517,-1.986,-0.55],
      [6.741,-3.118,-0.55],
      [6.85,-3.178,-0.55],
      [4.971,-6.537,-0.55],
      [-6.319,4.129,-0.55],
      [-4.979,6.523,6.101],
      [-6.319,4.129,7.574],
      [-8.179,0.803,5.521],
      [8.171,-0.816,6.168],
      [4.971,-6.537,5.548],
      [6.741,-3.118,7.62],
      [7.517,-1.986,6.888],
      [6.85,-3.178,7.621],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [4,5,6],
      [4,0,7],
      [1,4,7],
      [0,4,6],
      [8,1,7],
      [7,9,8],
      [10,7,0],
      [7,10,9],
      [1,8,2],
      [11,2,8],
      [10,0,6],
      [6,12,10],
      [3,14,4],
      [13,4,14],
      [4,13,5],
      [15,5,13],
      [2,11,3],
      [14,3,11],
      [5,15,12],
      [12,6,5],
      [9,13,8],
      [11,8,14],
      [14,8,13],
      [9,10,13],
      [12,15,13],
      [12,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.18,0.81],[4.97,-6.53]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.95,0.536],[4.03,5.13,0.536]],
    depth: 0.41,
    arch: 0.35,
    crown: 5.77,
    sill: true,
    ledge: 3.47,
  },
  {
    line: [[-4.98,6.53],[-8.18,0.81]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.15,0.669],[4.23,5.45,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.97,-6.53],[8.17,-0.81]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.17,0.669],[4.25,5.48,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12168070-amsterdam",
  name: "Pand 12168070 (Amsterdam)",
  description: "Pand 12168070 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 7 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
