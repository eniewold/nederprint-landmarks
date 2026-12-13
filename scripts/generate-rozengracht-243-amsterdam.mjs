// Rozengracht 243 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169815",
  origin: [120141.16,487233.78],
  groundHeight: 44.528,
  groundSamplePoints: [[-2.754,7.353],[-4.214,6.82],[-1.294,7.887],[-3.114,8.34]],
  groundNapM: 1.538,
  parts: [
  {
    vertices: [
      [-5.21,5.004,-0.55],
      [0.632,7.14,-0.55],
      [5.328,-5.709,-0.55],
      [3.038,-6.546,-0.55],
      [2.638,-5.457,-0.55],
      [-0.912,-6.753,-0.55],
      [0.632,7.14,14.168],
      [-5.21,5.004,14.147],
      [-0.912,-6.753,14.016],
      [2.638,-5.457,14.028],
      [3.038,-6.546,14.016],
      [5.328,-5.709,14.024],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [0,8,7],
      [8,5,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.63,7.153],[-5.211,5.018]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.16,0.648],[4.68,6.91,0.58],[8.27,10.51,0.58],[11.51,13.75,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.11,
    sill: true,
    ledge: 4.4,
  },
  {
    line: [[-0.914,-6.74],[2.637,-5.443]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.84,0.72],[4.92,7.13,0.58],[8.03,10.24,0.58],[11.14,13.34,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-243-amsterdam",
  name: "Rozengracht 243 (Amsterdam)",
  description: "Rozengracht 243 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00379/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
