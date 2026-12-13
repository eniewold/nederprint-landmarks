// Leidsestraat 78 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172144",
  origin: [120775.34,486496.91],
  groundHeight: 44.664,
  groundSamplePoints: [[5.039,-6.62],[3.849,-7.519],[6.23,-5.72],[5.672,-7.457]],
  groundNapM: 1.674,
  parts: [
  {
    vertices: [
      [-1.834,7.346,-0.55],
      [6.608,-3.757,-0.55],
      [1.844,-7.357,-0.55],
      [-6.588,3.683,-0.55],
      [-0.157,5.14,-0.55],
      [-5.21,1.878,-0.55],
      [3.405,-6.177,-0.55],
      [3.405,-6.177,18.13],
      [6.608,-3.757,17.336],
      [-0.157,5.14,12.077],
      [-0.157,5.14,17.344],
      [-1.834,7.346,12.056],
      [-6.588,3.683,12.088],
      [-5.21,1.878,12.105],
      [-3.523,2.967,18.134],
      [-3.523,2.967,12.095],
      [-5.21,1.878,17.329],
      [1.844,-7.357,17.343],
    ],
    faces: [
      [4,1,6],
      [6,2,5],
      [5,3,0],
      [5,4,6],
      [4,5,0],
      [8,6,1],
      [6,8,7],
      [9,10,8],
      [1,4,9],
      [9,8,1],
      [3,12,11],
      [11,0,3],
      [12,3,5],
      [5,13,12],
      [13,16,15],
      [14,15,16],
      [13,5,2],
      [13,17,16],
      [17,13,2],
      [17,2,6],
      [6,7,17],
      [15,14,10],
      [10,9,15],
      [0,11,4],
      [9,4,11],
      [16,17,14],
      [7,14,17],
      [7,8,10],
      [10,14,7],
      [13,15,12],
      [11,12,15],
      [9,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.844,-7.342],[6.607,-3.743]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.87,0.631],[4.95,7.26,0.58],[8.16,10.46,0.58],[11.36,13.67,0.58],[14.57,16.88,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 17.52,
    sill: true,
    ledge: 4.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsestraat-78-amsterdam",
  name: "Leidsestraat 78 (Amsterdam)",
  description: "Leidsestraat 78 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02688/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004157?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
