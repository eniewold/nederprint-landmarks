// Elandsgracht 87 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174559",
  origin: [120438.43,486924.78],
  groundHeight: 43.405,
  groundSamplePoints: [[-2.969,5.434],[-1.998,5.932],[-3.94,4.937],[-3.447,6.369]],
  groundNapM: 0.415,
  parts: [
  {
    vertices: [
      [-4.295,3.226,-0.55],
      [-0.41,5.216,-0.55],
      [4.784,-4.907,-0.55],
      [3.678,-5.477,-0.55],
      [2.536,-3.252,-0.55],
      [-0.088,-4.598,-0.55],
      [2.404,-3.321,-0.55],
      [3.676,-2.747,-0.55],
      [-0.41,5.216,16.732],
      [-4.295,3.226,16.72],
      [-0.088,-4.598,16.443],
      [2.404,-3.321,16.451],
      [2.404,-3.321,0.45],
      [2.337,-3.225,0.442],
      [2.337,-3.225,16.455],
      [4.784,-4.907,0.642],
      [3.678,-5.477,0.612],
      [2.536,-3.252,0.453],
      [3.676,-2.747,0.488],
      [3.676,-2.747,16.453],
    ],
    faces: [
      [7,3,4],
      [0,6,5],
      [6,0,1],
      [3,7,2],
      [6,1,4],
      [1,7,4],
      [0,9,1],
      [8,1,9],
      [10,5,6],
      [6,11,10],
      [13,14,6],
      [6,12,13],
      [11,6,14],
      [16,3,15],
      [2,15,3],
      [10,0,5],
      [0,10,9],
      [12,6,17],
      [4,17,6],
      [7,13,18],
      [7,19,14],
      [13,7,14],
      [17,4,16],
      [3,16,4],
      [1,8,19],
      [19,7,1],
      [7,18,15],
      [15,2,7],
      [10,11,14],
      [8,9,14],
      [14,19,8],
      [10,14,9],
      [17,16,18],
      [13,12,17],
      [15,18,16],
      [18,13,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.411,5.228],[-4.295,3.238]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.17,0.72],[4.36,6.52,0.65],[7.53,9.69,0.65],[10.7,12.86,0.65],[13.87,16.04,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 16.68,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-87-amsterdam",
  name: "Elandsgracht 87 (Amsterdam)",
  description: "Elandsgracht 87 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00580/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
