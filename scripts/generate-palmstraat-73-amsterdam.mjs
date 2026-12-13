// Palmstraat 73 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172556",
  origin: [120696.14,488302.39],
  groundHeight: 43.339,
  groundSamplePoints: [[-1.18,5.751],[-2.551,5.423],[0.192,6.08],[-1.424,6.773]],
  groundNapM: 0.349,
  parts: [
  {
    vertices: [
      [-3.607,3.792,-0.55],
      [1.878,5.106,-0.55],
      [3.683,-2.018,-0.55],
      [0.543,-2.815,-0.55],
      [1.326,-5.905,-0.55],
      [-0.995,-6.513,-0.55],
      [1.878,5.106,8.64],
      [-3.607,3.792,8.593],
      [-0.995,-6.513,8.204],
      [1.326,-5.905,8.226],
      [0.543,-2.815,8.343],
      [3.683,-2.018,8.372],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.877,5.095],[-3.608,3.782]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.64,0.605],[3.83,5.37,0.605],[6.38,7.91,0.605]],
    depth: 0.41,
    arch: 0,
    crown: 8.55,
    sill: false,
    ledge: 3.16,
  },
  {
    line: [[0.542,-2.825],[3.682,-2.029]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.56,0.72],[3.75,5.22,0.65],[6.23,7.69,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.326,-5.917],[0.542,-2.825]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.52,0.72],[3.71,5.14,0.65],[6.15,7.57,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmstraat-73-amsterdam",
  name: "Palmstraat 73 (Amsterdam)",
  description: "Palmstraat 73 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01063/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004799?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
