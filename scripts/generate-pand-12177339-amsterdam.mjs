// Pand 12177339 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177339",
  origin: [120980.63,487982.98],
  groundHeight: 43.945,
  groundSamplePoints: [[3.431,-1.867],[1.936,-4.498],[4.926,0.764],[4.344,-2.386]],
  groundNapM: 0.955,
  parts: [
  {
    vertices: [
      [-0.733,-6.449,-0.55],
      [-5.248,-3.936,-0.55],
      [0.728,6.423,-0.55],
      [5.247,4.074,-0.55],
      [5.101,3.818,-0.55],
      [-0.854,-6.383,-0.55],
      [5.101,3.818,2.624],
      [5.101,3.818,0.476],
      [5.247,4.074,2.625],
      [-0.854,-6.383,0.548],
      [-0.733,-6.449,0.551],
      [0.728,6.423,2.602],
      [-5.248,-3.936,2.571],
      [-0.854,-6.383,2.594],
      [3.96,4.416,0.449],
      [3.96,4.416,2.618],
    ],
    faces: [
      [2,3,4],
      [4,0,5],
      [5,1,2],
      [2,4,5],
      [3,8,7],
      [7,4,3],
      [6,7,8],
      [9,5,0],
      [0,10,9],
      [4,7,0],
      [10,0,7],
      [12,2,1],
      [2,12,11],
      [9,1,5],
      [9,13,12],
      [1,9,12],
      [14,15,9],
      [13,9,15],
      [2,11,3],
      [8,3,11],
      [15,14,7],
      [7,6,15],
      [9,10,7],
      [7,14,9],
      [12,13,15],
      [6,8,15],
      [11,12,15],
      [11,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.728,6.412],[-5.247,-3.947]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,1.9,0.576]],
    depth: 0.26,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.248,4.062],[0.728,6.412]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.93,0.554]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177339-amsterdam",
  name: "Pand 12177339 (Amsterdam)",
  description: "Pand 12177339 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
