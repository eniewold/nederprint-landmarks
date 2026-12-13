// Bloedstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178726",
  origin: [121745.91,487339.49],
  groundHeight: 43.516,
  groundSamplePoints: [[2.512,4.491],[3.579,3.953],[1.445,5.029],[2.985,5.428]],
  groundNapM: 0.526,
  parts: [
  {
    vertices: [
      [-0.229,4.361,-0.55],
      [4.039,2.208,-0.55],
      [0.17,-4.417,-0.55],
      [-4.018,-2.12,-0.55],
      [-1.629,-3.43,-0.55],
      [2.187,3.142,-0.55],
      [2.187,3.142,11.462],
      [-0.229,4.361,7.417],
      [4.039,2.208,8.222],
      [-4.018,-2.12,7.453],
      [-1.629,-3.43,11.534],
      [0.17,-4.417,8.326],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,2],
      [11,2,8],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.039,2.209],[-0.23,4.361]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.13,0.518],[4.21,5.78,0.518],[6.68,8.26,0.518]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.9,
    sill: true,
    ledge: 3.65,
    top: {"center":2.39,"width":3.7,"peak":12.94,"eave":8.75,"form":"hals","depth":0.17},
  },
  {
    line: [[0.169,-4.416],[4.039,2.209]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.19,0.585],[4.27,5.88,0.58],[6.78,8.39,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloedstraat-6-amsterdam",
  name: "Bloedstraat 6 (Amsterdam)",
  description: "Bloedstraat 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02908/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002956?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
