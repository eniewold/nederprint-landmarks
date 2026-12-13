// Haarlemmerstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171108",
  origin: [121411.85,488044.91],
  groundHeight: 45.478,
  groundSamplePoints: [[4.639,6.329],[5.716,5.277],[3.562,7.381],[5.373,7.08]],
  groundNapM: 2.488,
  parts: [
  {
    vertices: [
      [-0.832,-6.703,-0.55],
      [-6.299,-4.222,-0.55],
      [1.542,7.463,-0.55],
      [5.849,3.254,-0.55],
      [-4.069,-5.234,-0.55],
      [-4.336,-1.296,-0.55],
      [5.849,3.254,12.457],
      [1.542,7.463,12.488],
      [-4.336,-1.296,5.185],
      [-6.299,-4.222,4.879],
      [-4.336,-1.296,12.504],
      [-0.832,-6.703,12.475],
      [-4.069,-5.234,4.077],
      [-3.8,-3.891,12.496],
      [-3.8,-3.891,4.369],
      [-4.069,-5.234,12.495],
      [-2.623,-2.043,4.577],
      [-2.623,-2.043,12.493],
      [-2.499,-3.7,12.49],
      [-2.499,-3.7,4.108],
    ],
    faces: [
      [5,3,0],
      [4,1,5],
      [3,5,2],
      [0,4,5],
      [2,7,6],
      [6,3,2],
      [9,5,1],
      [5,9,8],
      [8,2,5],
      [8,10,7],
      [2,8,7],
      [3,6,0],
      [11,0,6],
      [12,1,4],
      [1,12,9],
      [15,14,12],
      [14,15,13],
      [17,8,16],
      [8,17,10],
      [12,4,0],
      [12,11,15],
      [11,12,0],
      [14,13,18],
      [18,19,14],
      [18,16,19],
      [16,18,17],
      [9,12,14],
      [16,8,14],
      [14,19,16],
      [9,14,8],
      [7,10,17],
      [18,11,17],
      [13,15,18],
      [7,17,6],
      [11,18,15],
      [6,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.849,3.259],[1.542,7.468]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.63,3.03,0.634],[4.39,6.28,0.634],[7.29,9.17,0.634],[10.18,12.06,0.634]],
    depth: 0.41,
    arch: 0,
    crown: 12.42,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerstraat-3-amsterdam",
  name: "Haarlemmerstraat 3 (Amsterdam)",
  description: "Haarlemmerstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02213/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003783?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
