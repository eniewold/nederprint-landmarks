// Pand 12180731 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180731",
  origin: [123653.56,486885.94],
  groundHeight: 43.721,
  groundSamplePoints: [[-2.842,2.857],[-2.343,3.354],[-3.342,2.361],[-3.583,3.602]],
  groundNapM: 0.731,
  parts: [
  {
    vertices: [
      [2.889,-0.898,-0.55],
      [0.892,-2.883,-0.55],
      [-2.889,0.916,-0.55],
      [-0.891,2.902,-0.55],
      [0.892,-2.883,2.413],
      [2.889,-0.898,2.403],
      [-0.891,2.902,2.46],
      [-2.889,0.916,2.47],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-0.892,2.893],[-2.889,0.907]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180731-amsterdam",
  name: "Pand 12180731 (Amsterdam)",
  description: "Pand 12180731 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01993/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
