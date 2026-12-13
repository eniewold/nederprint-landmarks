// Pand 12254442 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254442",
  origin: [121912.38,486859.44],
  groundHeight: 43.965,
  groundSamplePoints: [[-1.537,-2.259],[-2.764,-1.427],[-0.31,-3.091],[-2.126,-3.128]],
  groundNapM: 0.975,
  parts: [
  {
    vertices: [
      [3.229,-0.527,-0.55],
      [1.676,-2.819,-0.55],
      [-3.233,0.51,-0.55],
      [-1.68,2.8,-0.55],
      [1.676,-2.819,3.118],
      [3.229,-0.527,3.15],
      [-1.68,2.8,3.155],
      [-3.233,0.51,3.123],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.233,0.522],[1.675,-2.806]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.628]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254442-amsterdam",
  name: "Pand 12254442 (Amsterdam)",
  description: "Pand 12254442 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03721/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
