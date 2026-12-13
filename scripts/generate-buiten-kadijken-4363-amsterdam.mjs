// Buiten Kadijken 43–63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180974",
  origin: [122961.33,486938.61],
  groundHeight: 44.575,
  groundSamplePoints: [[6.049,-3.606],[7.89,-0.513],[4.209,-6.698],[6.952,-4.142]],
  groundNapM: 1.585,
  parts: [
  {
    vertices: [
      [1.209,-9.09,-0.55],
      [-8.08,-3.56,-0.55],
      [-6.073,-0.192,-0.55],
      [-7.103,0.421,-0.55],
      [-5.423,3.24,-0.55],
      [-3.744,6.061,-0.55],
      [-2.714,5.447,-0.55],
      [-0.712,8.807,-0.55],
      [8.573,3.28,-0.55],
      [-0.712,8.807,15.313],
      [-2.714,5.447,15.307],
      [8.573,3.28,15.165],
      [-8.08,-3.56,15.293],
      [1.209,-9.09,15.145],
      [-6.073,-0.192,15.298],
      [-3.744,6.061,15.324],
      [-5.423,3.24,15.319],
      [-7.103,0.421,15.315],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [6,7,8],
      [8,0,2],
      [2,4,6],
      [6,8,2],
      [10,7,6],
      [7,10,9],
      [7,9,11],
      [11,8,7],
      [13,1,0],
      [1,13,12],
      [12,2,1],
      [2,12,14],
      [5,15,10],
      [10,6,5],
      [16,5,4],
      [5,16,15],
      [14,3,2],
      [3,14,17],
      [17,4,3],
      [4,17,16],
      [8,11,13],
      [13,0,8],
      [14,12,13],
      [16,17,14],
      [10,15,16],
      [11,9,10],
      [14,13,11],
      [10,16,14],
      [14,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.208,-9.1],[8.571,3.27]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.86,0.652],[4.05,5.9,0.65],[6.91,8.76,0.65],[9.77,11.62,0.65],[12.63,14.48,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 15.12,
    sill: false,
    ledge: null,
  },
  {
    line: [[-6.074,-0.202],[-8.081,-3.571]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.89,0.72],[4.08,5.95,0.65],[6.96,8.84,0.65],[9.85,11.72,0.65],[12.73,14.61,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-kadijken-4363-amsterdam",
  name: "Buiten Kadijken 43–63 (Amsterdam)",
  description: "Buiten Kadijken 43–63 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00664/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001711?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
