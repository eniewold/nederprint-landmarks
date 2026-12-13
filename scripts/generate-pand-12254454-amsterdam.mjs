// Pand 12254454 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254454",
  origin: [121898.21,486869.08],
  groundHeight: 43.993,
  groundSamplePoints: [[-1.537,-2.253],[-0.314,-3.084],[-2.76,-1.423],[-2.127,-3.122]],
  groundNapM: 1.003,
  parts: [
  {
    vertices: [
      [3.231,-0.539,-0.55],
      [1.668,-2.81,-0.55],
      [-3.224,0.513,-0.55],
      [-1.685,2.79,-0.55],
      [1.668,-2.81,3.116],
      [3.231,-0.539,3.183],
      [-1.685,2.79,3.209],
      [-3.224,0.513,3.142],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.224,0.525],[1.668,-2.798]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.627]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254454-amsterdam",
  name: "Pand 12254454 (Amsterdam)",
  description: "Pand 12254454 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03725/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
