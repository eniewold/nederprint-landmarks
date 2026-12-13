// Anjeliersstraat 61 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173203",
  origin: [120763.3,487901.08],
  groundHeight: 43.548,
  groundSamplePoints: [[-1.942,6.069],[-0.624,6.495],[-3.26,5.643],[-2.265,7.068]],
  groundNapM: 0.558,
  parts: [
  {
    vertices: [
      [-4.161,3.944,-0.55],
      [1.11,5.649,-0.55],
      [4.156,-3.927,-0.55],
      [-1.123,-5.606,-0.55],
      [1.648,3.959,-0.55],
      [-3.541,1.996,-0.55],
      [1.648,3.959,9.003],
      [1.11,5.649,8.959],
      [1.648,3.959,11.934],
      [-1.604,3.839,8.964],
      [-1.604,3.839,11.899],
      [4.156,-3.927,12.016],
      [-4.161,3.944,8.93],
      [-1.123,-5.606,11.969],
      [-3.541,1.996,8.98],
      [-3.541,1.996,11.89],
    ],
    faces: [
      [5,4,2],
      [2,3,5],
      [4,0,1],
      [0,4,5],
      [1,7,4],
      [6,4,7],
      [9,10,6],
      [8,6,10],
      [6,8,11],
      [2,4,6],
      [6,11,2],
      [0,12,1],
      [7,1,12],
      [13,3,2],
      [2,11,13],
      [12,0,5],
      [5,14,12],
      [14,5,3],
      [14,13,15],
      [13,14,3],
      [14,15,10],
      [10,9,14],
      [6,7,9],
      [12,14,9],
      [12,9,7],
      [11,8,15],
      [15,13,11],
      [10,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.109,5.636],[-4.163,3.933]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.04,0.597],[3.95,5.61,0.597],[6.89,8.55,0.597]],
    depth: 0.41,
    arch: 0,
    crown: 8.91,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "anjeliersstraat-61-amsterdam",
  name: "Anjeliersstraat 61 (Amsterdam)",
  description: "Anjeliersstraat 61 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01319/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002718?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
