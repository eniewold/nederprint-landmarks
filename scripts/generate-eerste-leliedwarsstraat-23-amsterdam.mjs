// Eerste Leliedwarsstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174409",
  origin: [120664.47,487627.39],
  groundHeight: 43.459,
  groundSamplePoints: [[-4.007,-1.388],[-4.348,-0.375],[-3.666,-2.4],[-5.002,-1.723]],
  groundNapM: 0.469,
  parts: [
  {
    vertices: [
      [-2.045,-2.974,-0.55],
      [-3.351,1.0,-0.55],
      [-3.407,1.076,-0.55],
      [1.997,2.983,-0.55],
      [3.413,-1.028,-0.55],
      [-3.351,1.0,11.563],
      [-2.045,-2.974,11.506],
      [3.413,-1.028,11.606],
      [-3.407,1.076,11.564],
      [1.997,2.983,11.662],
    ],
    faces: [
      [1,2,3],
      [1,4,0],
      [4,1,3],
      [6,1,0],
      [1,6,5],
      [6,0,4],
      [4,7,6],
      [5,2,1],
      [2,5,8],
      [2,8,3],
      [9,3,8],
      [3,9,7],
      [7,4,3],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.409,1.068],[-2.046,-2.982]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.28,3.94,0.72],[4.99,7.33,0.58],[8.23,10.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.49,
    sill: true,
    ledge: 4.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-leliedwarsstraat-23-amsterdam",
  name: "Eerste Leliedwarsstraat 23 (Amsterdam)",
  description: "Eerste Leliedwarsstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00728/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002550?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
