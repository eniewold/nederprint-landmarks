// Pand 12180732 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180732",
  origin: [123655.56,486887.93],
  groundHeight: 43.717,
  groundSamplePoints: [[-2.846,2.853],[-3.345,2.356],[-2.347,3.35],[-3.587,3.597]],
  groundNapM: 0.727,
  parts: [
  {
    vertices: [
      [-2.891,0.912,-0.55],
      [-0.896,2.899,-0.55],
      [2.885,-0.902,-0.55],
      [0.889,-2.888,-0.55],
      [-0.896,2.899,2.475],
      [-2.891,0.912,2.483],
      [2.885,-0.902,2.4],
      [0.889,-2.888,2.408],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.896,2.89],[-2.892,0.903]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180732-amsterdam",
  name: "Pand 12180732 (Amsterdam)",
  description: "Pand 12180732 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01993/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
