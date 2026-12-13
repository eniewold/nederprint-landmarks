// Laagte Kadijk 55 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239317",
  origin: [122857.97,486898.18],
  groundHeight: 44.089,
  groundSamplePoints: [[2.635,4.484],[1.608,5.087],[3.662,3.88],[3.167,5.389]],
  groundNapM: 1.099,
  parts: [
  {
    vertices: [
      [0.105,-4.515,-0.55],
      [-4.003,-2.101,-0.55],
      [-0.102,4.538,-0.55],
      [4.006,2.124,-0.55],
      [2.542,-0.369,-0.55],
      [-1.568,2.041,-0.55],
      [4.006,2.124,3.714],
      [-0.102,4.538,3.725],
      [2.542,-0.369,7.096],
      [-1.568,2.041,7.113],
      [-4.003,-2.101,7.051],
      [0.105,-4.515,7.034],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,6],
      [6,3,2],
      [3,6,4],
      [8,4,6],
      [7,2,5],
      [5,9,7],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,8,11],
      [11,0,4],
      [6,7,8],
      [9,8,7],
      [9,10,11],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.004,-2.112],[0.104,-4.526]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.23,0.516],[4.42,6.36,0.516]],
    depth: 0.41,
    arch: 0,
    crown: 7.0,
    sill: false,
    ledge: 3.75,
  },
  {
    line: [[4.005,2.113],[-0.103,4.527]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.67,0.516]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-55-amsterdam",
  name: "Laagte Kadijk 55 (Amsterdam)",
  description: "Laagte Kadijk 55 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01689/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
