// Pand 12249759 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249759",
  origin: [120612.84,487277.8],
  groundHeight: 43.256,
  groundSamplePoints: [[4.629,1.93],[5.192,0.613],[4.065,3.247],[5.594,2.343]],
  groundNapM: 0.266,
  parts: [
  {
    vertices: [
      [2.261,4.047,-0.55],
      [4.517,-1.221,-0.55],
      [-2.239,-4.005,-0.55],
      [-3.293,-1.65,-0.55],
      [-4.495,1.262,-0.55],
      [-3.293,-1.65,11.125],
      [-2.239,-4.005,11.162],
      [4.517,-1.221,11.002],
      [-4.495,1.262,11.078],
      [2.261,4.047,10.919],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [5,3,2],
      [2,6,5],
      [7,2,1],
      [2,7,6],
      [8,4,3],
      [3,5,8],
      [4,8,9],
      [9,0,4],
      [0,9,1],
      [7,1,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.515,-1.235],[2.26,4.033]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.98,0.612],[5.06,7.21,0.58],[8.11,10.27,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12249759-amsterdam",
  name: "Pand 12249759 (Amsterdam)",
  description: "Pand 12249759 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
