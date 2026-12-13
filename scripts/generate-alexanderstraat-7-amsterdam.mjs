// Alexanderstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180652",
  origin: [123235.47,486319.24],
  groundHeight: 44.2,
  groundSamplePoints: [[-5.504,-3.657],[-6.27,-2.492],[-4.737,-4.823],[-6.381,-4.234]],
  groundNapM: 1.21,
  parts: [
  {
    vertices: [
      [-2.846,-5.247,-0.55],
      [-5.913,-0.586,-0.55],
      [2.818,5.24,-0.55],
      [5.915,0.6,-0.55],
      [4.035,-0.655,-0.55],
      [0.916,3.971,-0.55],
      [5.915,0.6,9.7],
      [2.818,5.24,9.608],
      [4.035,-0.655,15.044],
      [0.916,3.971,15.015],
      [-5.913,-0.586,13.92],
      [-2.846,-5.247,13.941],
    ],
    faces: [
      [2,3,4],
      [4,0,1],
      [4,5,2],
      [5,4,1],
      [2,7,3],
      [6,3,7],
      [6,4,3],
      [4,6,8],
      [5,9,7],
      [7,2,5],
      [1,10,5],
      [9,5,10],
      [10,1,0],
      [0,11,10],
      [11,0,4],
      [4,8,11],
      [6,7,9],
      [9,8,6],
      [9,10,8],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.909,-0.585],[-2.843,-5.246]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.83,0.6],[4.91,7.11,0.58],[8.01,10.21,0.58],[11.11,13.32,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.96,
    sill: true,
    ledge: 4.35,
  },
  {
    line: [[5.919,0.601],[2.822,5.241]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.94,0.6],[5.02,7.16,0.58],[8.06,10.19,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderstraat-7-amsterdam",
  name: "Alexanderstraat 7 (Amsterdam)",
  description: "Alexanderstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/14/TMX7316010203-002857/pano_0010_000028/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002685?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
