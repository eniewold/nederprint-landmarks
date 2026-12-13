// Goudsbloemstraat 104 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172487",
  origin: [120679.82,488204.78],
  groundHeight: 43.525,
  groundSamplePoints: [[-1.756,7.307],[-0.543,7.6],[-2.969,7.015],[-2.002,8.328]],
  groundNapM: 0.535,
  parts: [
  {
    vertices: [
      [-3.864,5.421,-0.55],
      [0.988,6.591,-0.55],
      [3.875,-5.389,-0.55],
      [-0.976,-6.56,-0.55],
      [3.443,-3.598,-0.55],
      [-1.57,-4.1,-0.55],
      [0.988,6.591,14.162],
      [-3.864,5.421,14.194],
      [-1.57,-4.1,11.704],
      [-1.57,-4.1,14.148],
      [-0.976,-6.56,11.478],
      [3.875,-5.389,11.291],
      [3.443,-3.598,11.455],
      [3.443,-3.598,14.112],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,5,3],
      [5,10,8],
      [11,3,2],
      [3,11,10],
      [4,12,11],
      [11,2,4],
      [13,8,12],
      [8,13,9],
      [1,6,12],
      [12,4,1],
      [13,12,6],
      [10,11,12],
      [12,8,10],
      [7,9,6],
      [13,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.977,-6.571],[3.875,-5.401]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.543],[3.84,5.45,0.543],[6.46,8.07,0.543],[9.08,10.7,0.543]],
    depth: 0.41,
    arch: 0,
    crown: 11.34,
    sill: false,
    ledge: 3.17,
  },
  {
    line: [[0.987,6.58],[-3.865,5.41]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.66,0.543],[3.85,5.5,0.543],[6.51,8.16,0.543],[9.17,10.83,0.543],[11.84,13.49,0.543]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-104-amsterdam",
  name: "Goudsbloemstraat 104 (Amsterdam)",
  description: "Goudsbloemstraat 104 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01358/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
