// Pand 12254435 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254435",
  origin: [121928.36,486851.95],
  groundHeight: 44.017,
  groundSamplePoints: [[3.569,-2.421],[3.181,-2.994],[3.957,-1.848],[4.438,-3.01]],
  groundNapM: 1.027,
  parts: [
  {
    vertices: [
      [-3.222,0.5,-0.55],
      [-1.663,2.799,-0.55],
      [3.229,-0.53,-0.55],
      [1.675,-2.822,-0.55],
      [-1.663,2.799,3.073],
      [-3.222,0.5,3.114],
      [3.229,-0.53,3.059],
      [1.675,-2.822,3.1],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.675,-2.809],[3.228,-0.518]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.39,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.228,-0.518],[-1.664,2.811]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.39,0.627]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254435-amsterdam",
  name: "Pand 12254435 (Amsterdam)",
  description: "Pand 12254435 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03714/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
