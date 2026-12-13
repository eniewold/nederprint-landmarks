// Frederiksplein 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171783",
  origin: [121751.67,486018.21],
  groundHeight: 44.129,
  groundSamplePoints: [[2.289,-4.468],[1.566,-5.781],[2.591,-5.473],[0.542,-6.088]],
  groundNapM: 1.139,
  parts: [
  {
    vertices: [
      [-3.024,2.868,-0.55],
      [1.325,3.992,-0.55],
      [2.926,-2.865,-0.55],
      [-1.173,-4.096,-0.55],
      [2.176,0.348,-0.55],
      [-2.017,-0.92,-0.55],
      [-2.413,0.57,-0.55],
      [1.812,1.91,-0.55],
      [-2.017,-0.92,13.408],
      [-1.173,-4.096,9.269],
      [1.325,3.992,11.522],
      [-3.024,2.868,11.518],
      [2.926,-2.865,9.264],
      [0.48,0.273,13.94],
      [0.48,0.273,12.961],
      [0.364,-0.186,13.428],
      [2.176,0.348,13.414],
      [2.176,0.348,13.47],
      [2.084,0.343,13.442],
      [1.812,1.91,11.616],
      [-2.413,0.57,11.623],
    ],
    faces: [
      [5,2,3],
      [7,0,1],
      [6,4,5],
      [2,5,4],
      [0,7,6],
      [4,6,7],
      [9,5,3],
      [5,9,8],
      [0,11,1],
      [10,1,11],
      [12,3,2],
      [3,12,9],
      [13,14,15],
      [16,17,18],
      [13,18,14],
      [7,19,4],
      [16,4,19],
      [17,16,19],
      [1,10,7],
      [19,7,10],
      [20,6,5],
      [5,8,20],
      [4,16,12],
      [12,2,4],
      [11,0,6],
      [6,20,11],
      [12,16,18],
      [18,13,15],
      [15,8,9],
      [15,12,18],
      [12,15,9],
      [10,11,19],
      [20,19,11],
      [18,17,19],
      [8,15,14],
      [19,20,14],
      [14,18,19],
      [8,14,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.173,-4.097],[2.926,-2.867]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.83,0.72],[4.9,6.76,0.58],[7.24,9.1,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.89,
    sill: true,
    ledge: 4.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "frederiksplein-2-12171783-amsterdam",
  name: "Frederiksplein 2 (Amsterdam)",
  description: "Frederiksplein 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00170/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
