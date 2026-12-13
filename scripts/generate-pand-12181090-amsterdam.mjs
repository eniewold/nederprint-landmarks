// Pand 12181090 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181090",
  origin: [122519.75,486127.7],
  groundHeight: 43.239,
  groundSamplePoints: [[-1.491,4.559],[-3.106,4.031],[0.124,5.087],[-1.817,5.557]],
  groundNapM: 0.249,
  parts: [
  {
    vertices: [
      [4.299,-2.223,-0.55],
      [-2.158,-4.334,-0.55],
      [-4.304,2.222,-0.55],
      [2.155,4.334,-0.55],
      [-2.158,-4.334,3.392],
      [4.299,-2.223,3.377],
      [2.155,4.334,3.311],
      [-4.304,2.222,3.326],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.158,4.332],[-4.301,2.22]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.64,0.523]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.155,-4.337],[4.302,-2.226]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.7,0.523]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181090-amsterdam",
  name: "Pand 12181090 (Amsterdam)",
  description: "Pand 12181090 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02660/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
