// Westermarkt 78 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174219",
  origin: [120745.43,487487.32],
  groundHeight: 44.699,
  groundSamplePoints: [[-0.159,-2.392],[0.853,-2.459],[-1.17,-2.326],[-0.227,-3.44]],
  groundNapM: 1.709,
  parts: [
  {
    vertices: [
      [1.954,-1.17,2.782],
      [2.092,0.924,2.782],
      [-1.954,1.192,2.782],
      [-2.091,-0.905,2.782],
      [-2.091,-0.905,-0.55],
      [1.954,-1.17,-0.55],
      [2.092,0.924,-0.55],
      [-1.954,1.192,-0.55],
    ],
    faces: [
      [2,3,1],
      [0,1,3],
      [0,4,5],
      [4,0,3],
      [1,0,5],
      [5,6,1],
      [2,1,6],
      [6,7,2],
      [7,4,3],
      [3,2,7],
      [4,7,6],
      [6,5,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.093,-0.912],[1.953,-1.178]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.091,0.917],[-1.955,1.183]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westermarkt-78-amsterdam",
  name: "Westermarkt 78 (Amsterdam)",
  description: "Westermarkt 78 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01005/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004853?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
