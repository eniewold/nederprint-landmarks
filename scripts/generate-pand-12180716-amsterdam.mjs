// Pand 12180716 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180716",
  origin: [123675.52,486907.79],
  groundHeight: 43.675,
  groundSamplePoints: [[-2.84,2.854],[-3.339,2.358],[-2.341,3.351],[-3.581,3.598]],
  groundNapM: 0.685,
  parts: [
  {
    vertices: [
      [-2.885,0.906,-0.55],
      [-0.89,2.892,-0.55],
      [2.892,-0.908,-0.55],
      [0.896,-2.894,-0.55],
      [-0.89,2.892,2.508],
      [-2.885,0.906,2.523],
      [2.892,-0.908,2.439],
      [0.896,-2.894,2.454],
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
    line: [[-0.89,2.891],[-2.886,0.904]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180716-amsterdam",
  name: "Pand 12180716 (Amsterdam)",
  description: "Pand 12180716 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01987/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
