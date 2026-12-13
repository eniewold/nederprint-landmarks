// Kerkstraat 315 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179871",
  origin: [121509.43,486185.36],
  groundHeight: 44.282,
  groundSamplePoints: [[0.157,-3.538],[-0.954,-4.375],[-1.847,-4.185],[-0.061,-4.565]],
  groundNapM: 1.292,
  parts: [
  {
    vertices: [
      [-1.319,2.435,-0.55],
      [2.241,1.629,-0.55],
      [1.331,-2.395,-0.55],
      [-2.241,-1.635,-0.55],
      [-1.743,0.563,-0.55],
      [1.893,0.088,-0.55],
      [-1.319,2.435,8.706],
      [-1.743,0.563,10.117],
      [-2.241,-1.635,8.959],
      [2.241,1.629,9.131],
      [1.893,0.088,10.293],
      [1.331,-2.395,8.984],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,5],
      [10,5,9],
      [8,3,2],
      [2,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [7,8,11],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.24,-1.648],[1.331,-2.408]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.53,0.72],[4.61,6.27,0.58],[6.61,8.27,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.19,
    sill: true,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-315-amsterdam",
  name: "Kerkstraat 315 (Amsterdam)",
  description: "Kerkstraat 315 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01211/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
