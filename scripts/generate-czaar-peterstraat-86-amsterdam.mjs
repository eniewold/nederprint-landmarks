// Czaar Peterstraat 86 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170651",
  origin: [123781.79,486950.03],
  groundHeight: 43.869,
  groundSamplePoints: [[-3.456,3.506],[-2.696,4.259],[-4.216,2.753],[-4.195,4.252]],
  groundNapM: 0.879,
  parts: [
  {
    vertices: [
      [-4.024,1.042,-0.55],
      [-0.985,4.055,-0.55],
      [4.021,-1.034,-0.55],
      [0.983,-4.048,-0.55],
      [3.34,-0.343,-0.55],
      [0.109,-3.159,-0.55],
      [-0.985,4.055,14.226],
      [-4.024,1.042,14.256],
      [0.109,-3.159,11.525],
      [0.109,-3.159,14.193],
      [0.983,-4.048,11.375],
      [3.34,-0.343,11.518],
      [3.34,-0.343,14.16],
      [4.021,-1.034,11.401],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,5,3],
      [5,10,8],
      [12,8,11],
      [8,12,9],
      [1,6,11],
      [11,4,1],
      [12,11,6],
      [10,3,2],
      [2,13,10],
      [4,11,13],
      [13,2,4],
      [7,9,6],
      [12,6,9],
      [8,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.986,4.053],[-4.025,1.041]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.67,0.72],[3.86,5.53,0.65],[6.54,8.2,0.65],[9.21,10.88,0.65],[11.89,13.55,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.19,
    sill: false,
    ledge: 3.19,
  },
  {
    line: [[0.983,-4.05],[4.02,-1.036]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.67,0.72],[3.86,5.49,0.65],[6.5,8.13,0.65],[9.14,10.76,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-86-amsterdam",
  name: "Czaar Peterstraat 86 (Amsterdam)",
  description: "Czaar Peterstraat 86 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00300/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
