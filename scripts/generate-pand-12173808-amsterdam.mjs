// Pand 12173808 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173808",
  origin: [120576.85,486692.39],
  groundHeight: 43.257,
  groundSamplePoints: [[-4.511,-2.281],[-4.034,-3.227],[-4.988,-1.334],[-5.448,-2.754]],
  groundNapM: 0.267,
  parts: [
  {
    vertices: [
      [-3.633,0.455,-0.55],
      [-3.662,0.518,-0.55],
      [2.358,3.552,-0.55],
      [4.266,-0.233,-0.55],
      [-2.351,-3.57,-0.55],
      [-4.231,0.16,-0.55],
      [-2.351,-3.57,6.753],
      [4.266,-0.233,6.615],
      [-3.662,0.518,6.733],
      [-3.633,0.455,6.733],
      [2.358,3.552,6.607],
      [-4.231,0.16,6.745],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [7,4,3],
      [4,7,6],
      [0,8,1],
      [8,0,9],
      [1,8,10],
      [10,2,1],
      [2,10,3],
      [7,3,10],
      [11,5,4],
      [4,6,11],
      [5,11,9],
      [9,0,5],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.26,0.22],[-2.351,-3.566]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.08,0.72],[4.27,6.06,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.266,-0.23],[2.357,3.556]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.01,0.72],[4.2,5.94,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173808-amsterdam",
  name: "Pand 12173808 (Amsterdam)",
  description: "Pand 12173808 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
