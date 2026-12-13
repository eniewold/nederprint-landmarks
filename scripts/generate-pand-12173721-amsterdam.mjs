// Pand 12173721 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173721",
  origin: [120683.82,488092.19],
  groundHeight: 43.588,
  groundSamplePoints: [[-2.491,-0.603],[-2.644,0.029],[-2.337,-1.235],[-3.511,-0.851]],
  groundNapM: 0.598,
  parts: [
  {
    vertices: [
      [-1.486,0.99,-0.55],
      [0.865,1.563,-0.55],
      [1.481,-0.964,-0.55],
      [-0.871,-1.535,-0.55],
      [0.865,1.563,6.125],
      [-1.486,0.99,6.052],
      [1.481,-0.964,6.103],
      [-0.871,-1.535,6.03],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.486,0.979],[-0.872,-1.548]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.1,0.72],[4.18,5.37,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173721-amsterdam",
  name: "Pand 12173721 (Amsterdam)",
  description: "Pand 12173721 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
