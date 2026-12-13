// Spuistraat 63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168539",
  origin: [121286.59,487653.66],
  groundHeight: 43.762,
  groundSamplePoints: [[-3.673,2.734],[-4.602,1.652],[-2.744,3.817],[-4.47,3.418]],
  groundNapM: 0.772,
  parts: [
  {
    vertices: [
      [-4.505,-0.325,-0.55],
      [-4.478,-0.274,-0.55],
      [-2.467,2.058,-0.55],
      [-2.352,1.971,-0.55],
      [-2.007,2.469,-0.55],
      [-2.072,2.517,-0.55],
      [-0.789,4.004,-0.55],
      [4.37,0.454,-0.55],
      [1.048,-4.095,-0.55],
      [2.693,-1.841,-0.55],
      [-4.478,-0.274,6.555],
      [-4.505,-0.325,6.477],
      [1.048,-4.095,7.026],
      [-0.789,4.004,6.675],
      [-2.072,2.517,9.886],
      [2.693,-1.841,10.944],
      [4.37,0.454,6.284],
      [-2.352,1.971,10.876],
      [-2.467,2.058,10.875],
      [-2.007,2.469,9.885],
    ],
    faces: [
      [4,5,6],
      [4,7,9],
      [1,8,0],
      [3,1,2],
      [7,4,6],
      [8,1,3],
      [4,9,3],
      [8,3,9],
      [11,1,0],
      [1,11,10],
      [11,0,8],
      [8,12,11],
      [13,6,5],
      [5,14,13],
      [7,16,9],
      [15,9,16],
      [9,15,12],
      [12,8,9],
      [2,18,3],
      [17,3,18],
      [10,2,1],
      [2,10,18],
      [6,13,16],
      [16,7,6],
      [19,4,3],
      [3,17,19],
      [19,5,4],
      [5,19,14],
      [12,10,11],
      [17,12,15],
      [10,17,18],
      [10,12,17],
      [16,13,15],
      [17,15,19],
      [14,19,13],
      [19,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.791,4.02],[-4.506,-0.31]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.06,0.61],[5.14,6.88,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.52,
    sill: true,
    ledge: 4.58,
    top: {"center":2.85,"width":4.63,"peak":10.52,"eave":7.37,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-63-amsterdam",
  name: "Spuistraat 63 (Amsterdam)",
  description: "Spuistraat 63 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00253/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
