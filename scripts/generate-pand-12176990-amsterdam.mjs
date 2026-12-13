// Pand 12176990 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176990",
  origin: [120978.5,488954.8],
  groundHeight: 44.308,
  groundSamplePoints: [[2.463,0.215],[2.356,1.432],[2.571,-1.002],[3.509,0.308]],
  groundNapM: 1.318,
  parts: [
  {
    vertices: [
      [-0.917,-2.519,-0.55],
      [-1.309,2.137,-0.55],
      [-1.347,2.349,-0.55],
      [0.903,2.535,-0.55],
      [1.333,-2.333,-0.55],
      [-1.309,2.137,1.359],
      [-0.917,-2.519,2.031],
      [1.333,-2.333,2.739],
      [-1.347,2.349,1.356],
      [0.903,2.535,2.668],
    ],
    faces: [
      [1,2,3],
      [1,4,0],
      [4,1,3],
      [5,1,0],
      [0,6,5],
      [6,0,4],
      [4,7,6],
      [8,2,1],
      [1,5,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [7,4,9],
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
    line: [[1.333,-2.337],[0.904,2.531]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.86,0.531]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176990-amsterdam",
  name: "Pand 12176990 (Amsterdam)",
  description: "Pand 12176990 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
