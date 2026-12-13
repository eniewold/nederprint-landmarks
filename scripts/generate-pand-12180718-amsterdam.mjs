// Pand 12180718 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180718",
  origin: [123679.51,486911.74],
  groundHeight: 43.667,
  groundSamplePoints: [[-2.836,2.877],[-2.337,3.374],[-3.336,2.381],[-3.577,3.622]],
  groundNapM: 0.677,
  parts: [
  {
    vertices: [
      [-2.883,0.929,-0.55],
      [-0.886,2.915,-0.55],
      [2.895,-0.886,-0.55],
      [0.842,-2.927,-0.55],
      [-0.886,2.915,2.514],
      [-2.883,0.929,2.529],
      [2.895,-0.886,2.445],
      [0.842,-2.927,2.459],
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
    line: [[-0.886,2.913],[-2.883,0.927]],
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
  slug: "pand-12180718-amsterdam",
  name: "Pand 12180718 (Amsterdam)",
  description: "Pand 12180718 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01985/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
