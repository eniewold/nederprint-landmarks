// Laagte Kadijk 57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239319",
  origin: [122866.19,486893.35],
  groundHeight: 44.246,
  groundSamplePoints: [[2.631,4.486],[1.604,5.09],[3.659,3.883],[3.163,5.391]],
  groundNapM: 1.256,
  parts: [
  {
    vertices: [
      [-0.106,4.539,-0.55],
      [4.004,2.126,-0.55],
      [0.103,-4.513,-0.55],
      [-4.007,-2.1,-0.55],
      [2.508,-0.419,-0.55],
      [-1.577,2.035,-0.55],
      [4.004,2.126,3.609],
      [-0.106,4.539,3.629],
      [-1.577,2.035,6.928],
      [-4.007,-2.1,6.864],
      [2.508,-0.419,6.962],
      [0.103,-4.513,6.898],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [1,6,4],
      [10,4,6],
      [9,3,2],
      [2,11,9],
      [4,10,11],
      [11,2,4],
      [7,8,6],
      [10,6,8],
      [8,9,10],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.008,-2.11],[0.101,-4.524]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.14,0.516],[4.33,6.2,0.516]],
    depth: 0.41,
    arch: 0,
    crown: 6.84,
    sill: false,
    ledge: 3.66,
  },
  {
    line: [[4.002,2.115],[-0.107,4.529]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.55,0.516]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-57-amsterdam",
  name: "Laagte Kadijk 57 (Amsterdam)",
  description: "Laagte Kadijk 57 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01689/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
