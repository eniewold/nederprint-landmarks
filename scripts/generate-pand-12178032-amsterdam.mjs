// Pand 12178032 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178032",
  origin: [121770.56,487598.33],
  groundHeight: 44.032,
  groundSamplePoints: [[-3.911,-7.209],[-2.853,-7.82],[-4.969,-6.599],[-5.493,-7.508]],
  groundNapM: 1.042,
  parts: [
  {
    vertices: [
      [-1.121,-7.257,-0.55],
      [-5.351,-4.816,-0.55],
      [1.08,7.24,-0.55],
      [5.378,4.769,-0.55],
      [-0.238,-5.624,-0.55],
      [-4.412,-3.056,-0.55],
      [-0.238,-5.624,12.791],
      [5.378,4.769,12.847],
      [1.08,7.24,12.881],
      [-4.412,-3.056,12.825],
      [-5.351,-4.816,10.129],
      [-1.121,-7.257,10.281],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,6],
      [6,4,3],
      [9,2,5],
      [2,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [10,1,0],
      [0,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [11,6,9],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.351,-4.819],[-1.121,-7.261]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.94,0.531],[5.02,7.16,0.531],[8.06,10.19,0.531]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.83,
    sill: true,
    ledge: 4.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178032-amsterdam",
  name: "Pand 12178032 (Amsterdam)",
  description: "Pand 12178032 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
