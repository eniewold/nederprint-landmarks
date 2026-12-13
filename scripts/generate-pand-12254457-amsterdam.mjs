// Pand 12254457 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254457",
  origin: [121889.6,486856.41],
  groundHeight: 43.974,
  groundSamplePoints: [[1.535,2.252],[2.766,1.419],[0.305,3.085],[2.124,3.121]],
  groundNapM: 0.984,
  parts: [
  {
    vertices: [
      [3.24,-0.545,-0.55],
      [1.675,-2.815,-0.55],
      [-3.226,0.511,-0.55],
      [-1.681,2.787,-0.55],
      [1.675,-2.815,3.144],
      [3.24,-0.545,3.103],
      [-1.681,2.787,3.117],
      [-3.226,0.511,3.158],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.239,-0.532],[-1.682,2.8]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.629]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254457-amsterdam",
  name: "Pand 12254457 (Amsterdam)",
  description: "Pand 12254457 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03725/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
