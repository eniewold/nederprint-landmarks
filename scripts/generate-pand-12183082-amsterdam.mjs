// Pand 12183082 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183082",
  origin: [122197.51,486221.1],
  groundHeight: 43.672,
  groundSamplePoints: [[-0.795,2.706],[-2.911,2.086],[1.321,3.325],[-1.09,3.713]],
  groundNapM: 0.682,
  parts: [
  {
    vertices: [
      [4.659,-0.161,-0.55],
      [-3.824,-2.655,-0.55],
      [-4.65,0.173,-0.55],
      [3.814,2.651,-0.55],
      [-0.556,1.372,-0.55],
      [0.261,-1.454,-0.55],
      [3.814,2.651,2.762],
      [-0.556,1.372,2.227],
      [-0.556,1.372,2.693],
      [0.261,-1.454,2.193],
      [0.261,-1.454,2.669],
      [-4.65,0.173,2.199],
      [-3.824,-2.655,2.165],
      [4.659,-0.161,2.739],
    ],
    faces: [
      [5,3,0],
      [5,1,2],
      [3,5,4],
      [4,5,2],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [10,7,9],
      [7,10,8],
      [12,2,1],
      [2,12,11],
      [12,1,5],
      [5,9,12],
      [3,6,13],
      [13,0,3],
      [9,5,0],
      [9,13,10],
      [13,9,0],
      [2,11,4],
      [7,4,11],
      [6,8,10],
      [10,13,6],
      [12,9,11],
      [7,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.662,-0.164],[3.816,2.649]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12183082-amsterdam",
  name: "Pand 12183082 (Amsterdam)",
  description: "Pand 12183082 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
