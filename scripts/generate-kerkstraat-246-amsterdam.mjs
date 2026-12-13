// Kerkstraat 246 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180090",
  origin: [121312.25,486213.75],
  groundHeight: 44.652,
  groundSamplePoints: [[1.048,4.514],[2.419,4.185],[-0.323,4.843],[1.293,5.535]],
  groundNapM: 1.662,
  parts: [
  {
    vertices: [
      [2.014,-3.823,-0.55],
      [-3.482,-2.563,-0.55],
      [-2.008,3.873,-0.55],
      [3.475,2.556,-0.55],
      [-2.843,0.227,-0.55],
      [-2.42,2.077,-0.55],
      [3.052,0.709,-0.55],
      [2.632,-1.126,-0.55],
      [2.632,-1.126,13.644],
      [3.052,0.709,10.499],
      [-3.482,-2.563,13.808],
      [2.014,-3.823,13.763],
      [-2.42,2.077,10.513],
      [-2.843,0.227,13.685],
      [0.173,1.358,13.587],
      [0.173,1.358,10.622],
      [1.811,-0.923,13.65],
      [3.475,2.556,10.385],
      [-2.008,3.873,10.403],
    ],
    faces: [
      [3,5,2],
      [5,3,6],
      [1,7,0],
      [7,1,4],
      [5,6,4],
      [7,4,6],
      [6,9,7],
      [8,7,9],
      [11,1,0],
      [1,11,10],
      [12,5,4],
      [4,13,12],
      [15,13,14],
      [14,16,15],
      [13,4,1],
      [1,10,13],
      [7,8,0],
      [11,0,8],
      [2,18,17],
      [17,3,2],
      [18,2,5],
      [5,12,18],
      [3,17,6],
      [9,6,17],
      [13,10,16],
      [16,14,13],
      [11,8,16],
      [11,16,10],
      [16,8,9],
      [12,13,15],
      [15,16,9],
      [9,12,15],
      [18,12,17],
      [9,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.475,2.543],[-2.009,3.86]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.75,0.605],[4.83,6.84,0.58],[7.74,9.74,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.38,
    sill: true,
    ledge: 4.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-246-amsterdam",
  name: "Kerkstraat 246 (Amsterdam)",
  description: "Kerkstraat 246 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01250/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
