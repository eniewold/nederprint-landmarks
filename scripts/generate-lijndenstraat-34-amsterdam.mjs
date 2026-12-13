// Lijndenstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180811",
  origin: [123956.1,487111.03],
  groundHeight: 43.858,
  groundSamplePoints: [[3.775,3.75],[2.936,4.594],[4.614,2.907],[4.52,4.491]],
  groundNapM: 0.868,
  parts: [
  {
    vertices: [
      [-1.139,-4.494,-0.55],
      [-4.495,-1.119,-0.55],
      [1.141,4.487,-0.55],
      [4.497,1.112,-0.55],
      [1.724,-1.646,-0.55],
      [-1.657,1.705,-0.55],
      [4.497,1.112,14.364],
      [1.141,4.487,14.353],
      [1.724,-1.646,17.68],
      [-1.657,1.705,17.699],
      [-4.495,-1.119,13.279],
      [-1.139,-4.494,13.223],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [6,4,3],
      [4,6,8],
      [5,9,7],
      [7,2,5],
      [1,10,5],
      [9,5,10],
      [11,1,0],
      [1,11,10],
      [11,0,4],
      [4,8,11],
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
    line: [[4.496,1.111],[1.14,4.486]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.36,0.515],[4.92,7.3,0.515],[8.17,10.56,0.515],[11.46,13.85,0.515]],
    depth: 0.41,
    arch: 0,
    crown: 14.77,
    sill: true,
    ledge: 4.6,
  },
  {
    line: [[-4.496,-1.121],[-1.139,-4.495]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.77,0.515],[4.85,7.02,0.515],[7.92,10.08,0.515],[10.98,13.14,0.515]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijndenstraat-34-amsterdam",
  name: "Lijndenstraat 34 (Amsterdam)",
  description: "Lijndenstraat 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00418/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004182?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
