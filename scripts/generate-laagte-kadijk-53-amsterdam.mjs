// Laagte Kadijk 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239315",
  origin: [122849.75,486903.01],
  groundHeight: 44.138,
  groundSamplePoints: [[2.638,4.482],[1.611,5.085],[3.665,3.878],[3.17,5.387]],
  groundNapM: 1.148,
  parts: [
  {
    vertices: [
      [0.11,-4.518,-0.55],
      [-4.0,-2.103,-0.55],
      [-0.099,4.536,-0.55],
      [4.009,2.121,-0.55],
      [2.55,-0.363,-0.55],
      [-1.553,2.059,-0.55],
      [2.55,-0.363,7.023],
      [4.009,2.121,3.65],
      [-1.553,2.059,7.021],
      [-4.0,-2.103,7.034],
      [-0.099,4.536,3.659],
      [0.11,-4.518,7.036],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [8,5,1],
      [1,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,7],
      [7,3,2],
      [9,1,0],
      [0,11,9],
      [4,6,0],
      [11,0,6],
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
    line: [[-4.001,-2.114],[0.108,-4.528]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.22,0.516],[4.41,6.35,0.516]],
    depth: 0.41,
    arch: 0,
    crown: 6.99,
    sill: false,
    ledge: 3.74,
  },
  {
    line: [[4.008,2.111],[-0.1,4.525]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.6,0.516]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-53-amsterdam",
  name: "Laagte Kadijk 53 (Amsterdam)",
  description: "Laagte Kadijk 53 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track10_Sphere_00013/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
