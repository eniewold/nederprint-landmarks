// Weteringschans 124 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177767",
  origin: [121587.97,485808.02],
  groundHeight: 44.275,
  groundSamplePoints: [[0.852,8.079],[-1.026,8.276],[2.731,7.882],[0.962,9.123]],
  groundNapM: 1.285,
  parts: [
  {
    vertices: [
      [1.811,6.601,-0.55],
      [4.376,6.318,-0.55],
      [4.469,6.344,-0.55],
      [2.989,-7.139,-0.55],
      [-4.405,-6.4,-0.55],
      [-3.044,7.132,-0.55],
      [-0.594,6.864,-0.55],
      [1.817,6.65,-0.55],
      [4.376,6.318,16.791],
      [1.811,6.601,16.794],
      [1.817,6.65,16.795],
      [-0.594,6.864,16.797],
      [-3.044,7.132,16.801],
      [-4.405,-6.4,16.636],
      [2.989,-7.139,16.627],
      [4.469,6.344,16.791],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [6,7,0],
      [0,1,3],
      [0,4,6],
      [4,0,3],
      [0,9,8],
      [8,1,0],
      [7,10,9],
      [9,0,7],
      [6,11,10],
      [10,7,6],
      [5,12,11],
      [11,6,5],
      [13,5,4],
      [5,13,12],
      [2,15,14],
      [14,3,2],
      [1,8,15],
      [15,2,1],
      [14,4,3],
      [4,14,13],
      [11,12,13],
      [9,10,11],
      [14,15,8],
      [11,13,9],
      [8,9,14],
      [14,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.468,6.342],[-3.045,7.13]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.68,0.577],[4.76,6.92,0.577],[7.82,9.98,0.577],[10.88,13.05,0.577],[13.95,16.11,0.577]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.75,
    sill: true,
    ledge: 4.2,
  },
  {
    line: [[-4.406,-6.403],[2.989,-7.142]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.64,0.57],[4.72,6.85,0.57],[7.75,9.89,0.57],[10.79,12.92,0.57],[13.82,15.95,0.57]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-124-amsterdam",
  name: "Weteringschans 124 (Amsterdam)",
  description: "Weteringschans 124 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00988/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
