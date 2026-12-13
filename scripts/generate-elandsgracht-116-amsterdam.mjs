// Elandsgracht 116 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174351",
  origin: [120417.39,486956.78],
  groundHeight: 43.458,
  groundSamplePoints: [[3.136,-5.938],[1.608,-6.744],[4.664,-5.132],[3.626,-6.867]],
  groundNapM: 0.468,
  parts: [
  {
    vertices: [
      [5.563,-3.145,-0.55],
      [-0.55,-6.369,-0.55],
      [-5.557,3.116,-0.55],
      [0.554,6.341,-0.55],
      [4.107,-0.387,-0.55],
      [-2.019,-3.586,-0.55],
      [-2.83,-2.05,-0.55],
      [-4.36,0.85,-0.55],
      [0.554,6.341,16.729],
      [-5.557,3.116,16.76],
      [-4.36,0.85,17.969],
      [1.326,3.945,19.519],
      [1.326,3.945,17.901],
      [-4.36,0.85,19.509],
      [-2.019,-3.586,20.338],
      [-0.55,-6.369,16.868],
      [5.563,-3.145,16.883],
      [2.832,0.844,19.529],
      [-2.83,-2.05,19.518],
      [4.107,-0.387,20.322],
    ],
    faces: [
      [7,3,4],
      [4,0,1],
      [4,6,7],
      [3,7,2],
      [4,1,5],
      [6,4,5],
      [2,9,8],
      [8,3,2],
      [9,2,7],
      [7,10,9],
      [10,13,11],
      [11,12,10],
      [15,5,1],
      [5,15,14],
      [15,1,0],
      [0,16,15],
      [11,17,12],
      [10,7,6],
      [10,18,13],
      [18,10,6],
      [18,6,5],
      [5,14,18],
      [3,8,4],
      [19,4,8],
      [4,19,16],
      [16,0,4],
      [11,13,17],
      [18,17,13],
      [18,14,17],
      [9,10,12],
      [19,17,14],
      [8,9,12],
      [17,19,12],
      [8,12,19],
      [14,15,19],
      [16,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.55,-6.356],[5.562,-3.132]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,2.75,0.532],[3.94,5.7,0.532],[6.71,8.47,0.532],[9.48,11.25,0.532],[12.26,14.02,0.532],[15.03,16.79,0.532]],
    depth: 0.41,
    arch: 0,
    crown: 17.43,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-116-amsterdam",
  name: "Elandsgracht 116 (Amsterdam)",
  description: "Elandsgracht 116 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00178/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
