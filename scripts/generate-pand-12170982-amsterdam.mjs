// Pand 12170982 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170982",
  origin: [121356.03,487650.96],
  groundHeight: 43.931,
  groundSamplePoints: [[-2.053,1.97],[-3.186,0.787],[-0.92,3.152],[-2.811,2.696]],
  groundNapM: 0.941,
  parts: [
  {
    vertices: [
      [-1.176,-3.421,-0.55],
      [-3.342,-1.344,-0.55],
      [1.188,3.384,-0.55],
      [3.354,1.309,-0.55],
      [-3.342,-1.344,2.534],
      [-1.176,-3.421,2.918],
      [3.354,1.309,2.904],
      [1.188,3.384,2.52],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.187,3.4],[-3.344,-1.329]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.91,0.668]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170982-amsterdam",
  name: "Pand 12170982 (Amsterdam)",
  description: "Pand 12170982 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02496/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
