// Sloterdijkstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173223",
  origin: [120779.57,488778.77],
  groundHeight: 44.419,
  groundSamplePoints: [[-0.417,-6.494],[0.758,-6.578],[-1.592,-6.41],[-0.492,-7.541]],
  groundNapM: 1.429,
  parts: [
  {
    vertices: [
      [-2.67,-4.977,-0.55],
      [-2.291,2.631,-0.55],
      [-2.23,5.191,-0.55],
      [2.814,4.874,-0.55],
      [2.029,-5.313,-0.55],
      [-2.287,2.777,-0.55],
      [2.655,2.808,-0.55],
      [-2.291,2.631,9.034],
      [-2.67,-4.977,8.837],
      [2.029,-5.313,8.99],
      [-2.23,5.191,2.784],
      [-2.287,2.777,3.717],
      [2.655,2.808,9.207],
      [2.655,2.808,3.787],
      [-2.287,2.777,9.037],
      [2.814,4.874,2.991],
    ],
    faces: [
      [6,2,3],
      [1,6,4],
      [4,0,1],
      [2,6,5],
      [5,6,1],
      [8,1,0],
      [1,8,7],
      [8,0,4],
      [4,9,8],
      [10,2,5],
      [5,11,10],
      [11,14,13],
      [12,13,14],
      [2,10,3],
      [15,3,10],
      [11,5,1],
      [11,7,14],
      [7,11,1],
      [3,15,6],
      [13,6,15],
      [13,12,9],
      [4,6,13],
      [13,9,4],
      [10,11,13],
      [13,15,10],
      [7,8,9],
      [12,14,7],
      [7,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.671,-4.98],[2.029,-5.315]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.67,2.87,0.509],[3.96,5.6,0.509],[6.74,8.38,0.509]],
    depth: 0.41,
    arch: 0,
    crown: 8.84,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "sloterdijkstraat-8-amsterdam",
  name: "Sloterdijkstraat 8 (Amsterdam)",
  description: "Sloterdijkstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00984/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004954?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
