// Pand 12172297 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172297",
  origin: [120822.67,487288.77],
  groundHeight: 44.607,
  groundSamplePoints: [[-0.399,-5.785],[-1.296,-5.708],[0.498,-5.862],[-0.489,-6.831]],
  groundNapM: 1.617,
  parts: [
  {
    vertices: [
      [-1.514,4.479,-0.55],
      [2.079,4.249,-0.55],
      [1.52,-4.443,-0.55],
      [1.225,-4.43,-0.55],
      [-1.901,-4.234,-0.55],
      [-2.076,-4.272,-0.55],
      [2.079,4.249,15.981],
      [-1.514,4.479,15.889],
      [-2.076,-4.272,16.519],
      [-1.901,-4.234,16.52],
      [1.225,-4.43,16.6],
      [1.52,-4.443,16.608],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,1],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [8,5,4],
      [4,9,8],
      [9,4,3],
      [3,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,2],
      [11,2,6],
      [9,10,7],
      [7,8,9],
      [11,6,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.077,-4.286],[1.51,-4.594]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.34,4.32,0.72],[5.31,8.13,0.58],[9.03,11.85,0.58],[12.75,15.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172297-amsterdam",
  name: "Pand 12172297 (Amsterdam)",
  description: "Pand 12172297 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01095/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
