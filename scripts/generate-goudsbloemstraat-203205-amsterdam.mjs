// Goudsbloemstraat 203–205 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168621",
  origin: [120551.68,488153.11],
  groundHeight: 43.437,
  groundSamplePoints: [[1.724,-7.458],[3.988,-6.913],[-0.54,-8.002],[1.97,-8.478]],
  groundNapM: 0.447,
  parts: [
  {
    vertices: [
      [-5.932,5.052,-0.55],
      [3.123,7.241,-0.55],
      [5.936,-5.056,-0.55],
      [-3.12,-7.232,-0.55],
      [3.497,5.606,-0.55],
      [5.513,-3.203,-0.55],
      [-3.547,-5.368,-0.55],
      [-5.559,3.422,-0.55],
      [5.513,-3.203,14.171],
      [3.497,5.606,14.154],
      [5.936,-5.056,11.719],
      [-5.932,5.052,12.089],
      [-5.559,3.422,14.197],
      [-3.547,-5.368,14.214],
      [-3.12,-7.232,11.747],
      [3.123,7.241,12.039],
    ],
    faces: [
      [6,5,2],
      [2,3,6],
      [4,0,1],
      [7,5,6],
      [5,7,4],
      [0,4,7],
      [4,9,5],
      [8,5,9],
      [5,8,10],
      [10,2,5],
      [11,0,7],
      [7,12,11],
      [14,6,3],
      [6,14,13],
      [12,7,6],
      [6,13,12],
      [0,11,15],
      [15,1,0],
      [10,3,2],
      [3,10,14],
      [1,15,4],
      [9,4,15],
      [8,9,12],
      [12,13,8],
      [14,10,8],
      [8,13,14],
      [11,12,15],
      [9,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.124,7.24],[-5.931,5.05]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.77,3.23,0.554],[3.9,5.84,0.554],[6.85,8.8,0.554],[9.81,11.76,0.554]],
    depth: 0.41,
    arch: 0,
    crown: 12.68,
    sill: false,
    ledge: 3.51,
  },
  {
    line: [[-3.12,-7.234],[5.937,-5.056]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.91,0.554],[4.1,5.97,0.554],[6.98,8.85,0.554],[9.86,11.73,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-203205-amsterdam",
  name: "Goudsbloemstraat 203–205 (Amsterdam)",
  description: "Goudsbloemstraat 203–205 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01385/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
