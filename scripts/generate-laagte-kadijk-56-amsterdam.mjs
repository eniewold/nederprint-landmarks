// Laagte Kadijk 56 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239318",
  origin: [122862.08,486895.77],
  groundHeight: 44.094,
  groundSamplePoints: [[2.633,4.48],[1.606,5.083],[3.66,3.876],[3.165,5.385]],
  groundNapM: 1.104,
  parts: [
  {
    vertices: [
      [0.103,-4.52,-0.55],
      [-4.005,-2.105,-0.55],
      [-0.104,4.534,-0.55],
      [4.004,2.119,-0.55],
      [2.53,-0.39,-0.55],
      [-1.57,2.037,-0.55],
      [2.53,-0.39,7.115],
      [4.004,2.119,3.716],
      [-1.57,2.037,7.098],
      [-4.005,-2.105,7.031],
      [-0.104,4.534,3.716],
      [0.103,-4.52,7.048],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,7],
      [7,3,2],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,10],
      [7,10,6],
      [8,9,6],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.006,-2.116],[0.102,-4.53]],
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
    line: [[4.003,2.109],[-0.105,4.523]],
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
  slug: "laagte-kadijk-56-amsterdam",
  name: "Laagte Kadijk 56 (Amsterdam)",
  description: "Laagte Kadijk 56 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01689/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
