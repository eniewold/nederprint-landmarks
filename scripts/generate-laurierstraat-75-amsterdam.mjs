// Laurierstraat 75 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169950",
  origin: [120475.71,487235.73],
  groundHeight: 44.084,
  groundSamplePoints: [[3.182,-7.732],[4.481,-7.198],[1.883,-8.266],[3.582,-8.703]],
  groundNapM: 1.094,
  parts: [
  {
    vertices: [
      [-5.262,5.402,-0.55],
      [-0.069,7.546,-0.55],
      [5.268,-5.428,-0.55],
      [0.071,-7.565,-0.55],
      [-4.945,4.628,-0.55],
      [0.239,6.796,-0.55],
      [-5.262,5.402,8.765],
      [-4.945,4.628,11.373],
      [0.071,-7.565,11.977],
      [-0.069,7.546,8.804],
      [5.268,-5.428,11.946],
      [0.239,6.796,11.34],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [7,4,3],
      [3,8,7],
      [0,6,1],
      [9,1,6],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,2],
      [10,2,11],
      [6,7,9],
      [11,9,7],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.07,7.559],[-5.263,5.414]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.02,0.603],[4.54,6.53,0.58],[7.43,9.43,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.35,
    sill: true,
    ledge: 4.26,
  },
  {
    line: [[0.071,-7.552],[5.267,-5.415]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.32,0.603],[5.4,7.88,0.58],[8.78,11.26,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-75-amsterdam",
  name: "Laurierstraat 75 (Amsterdam)",
  description: "Laurierstraat 75 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01520/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
