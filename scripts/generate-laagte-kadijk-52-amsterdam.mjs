// Laagte Kadijk 52 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239314",
  origin: [122845.65,486905.42],
  groundHeight: 44.087,
  groundSamplePoints: [[2.63,4.486],[1.603,5.089],[3.657,3.882],[3.162,5.391]],
  groundNapM: 1.097,
  parts: [
  {
    vertices: [
      [0.1,-4.513,-0.55],
      [-4.008,-2.1,-0.55],
      [-0.107,4.539,-0.55],
      [4.001,2.126,-0.55],
      [2.538,-0.366,-0.55],
      [-1.565,2.057,-0.55],
      [-1.565,2.057,7.07],
      [-4.008,-2.1,7.096],
      [-0.107,4.539,3.763],
      [2.538,-0.366,7.066],
      [4.001,2.126,3.748],
      [0.1,-4.513,7.092],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [6,5,1],
      [1,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [11,1,0],
      [1,11,7],
      [4,9,0],
      [11,0,9],
      [6,9,10],
      [10,8,6],
      [6,7,9],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.009,-2.11],[0.099,-4.524]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.516],[4.44,6.41,0.516]],
    depth: 0.41,
    arch: 0,
    crown: 7.05,
    sill: false,
    ledge: 3.77,
  },
  {
    line: [[4.0,2.115],[-0.108,4.529]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.69,0.516]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-52-amsterdam",
  name: "Laagte Kadijk 52 (Amsterdam)",
  description: "Laagte Kadijk 52 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01685/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
