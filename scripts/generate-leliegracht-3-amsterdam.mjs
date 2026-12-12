// Leliegracht 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167656",
  origin: [120951.96,487546.06],
  groundHeight: 44.118,
  groundSamplePoints: [[3.918,6.925],[4.821,6.435],[3.016,7.415],[4.419,7.848]],
  groundNapM: 1.128,
  parts: [
  {
    vertices: [
      [1.469,6.726,-0.55],
      [5.079,4.767,-0.55],
      [-1.499,-6.751,-0.55],
      [-5.066,-4.715,-0.55],
      [1.103,-2.195,-0.55],
      [-2.835,-0.809,-0.55],
      [-1.477,-1.693,14.493],
      [-1.477,-1.693,11.331],
      [0.239,-2.657,11.27],
      [0.239,-2.657,14.421],
      [-2.835,-0.809,11.38],
      [-5.066,-4.715,11.384],
      [5.079,4.767,14.451],
      [1.469,6.726,14.602],
      [-1.499,-6.751,11.257],
      [0.656,-2.039,11.268],
      [0.656,-2.039,14.423],
      [-1.338,-1.336,14.497],
      [-1.338,-1.336,11.332],
      [-2.835,-0.809,14.553],
      [1.103,-2.195,11.253],
      [1.103,-2.195,14.406],
    ],
    faces: [
      [5,4,2],
      [2,3,5],
      [4,0,1],
      [0,4,5],
      [9,7,8],
      [7,9,6],
      [10,5,3],
      [3,11,10],
      [0,13,12],
      [12,1,0],
      [14,3,2],
      [3,14,11],
      [15,16,9],
      [9,8,15],
      [6,18,7],
      [18,6,17],
      [17,10,18],
      [10,17,19],
      [10,0,5],
      [10,19,13],
      [0,10,13],
      [4,20,2],
      [14,2,20],
      [21,15,20],
      [15,21,16],
      [1,12,20],
      [20,4,1],
      [21,20,12],
      [10,11,7],
      [7,18,10],
      [20,15,8],
      [14,7,11],
      [14,20,8],
      [8,7,14],
      [6,9,17],
      [13,19,17],
      [21,12,16],
      [16,17,9],
      [13,16,12],
      [17,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.079,4.759],[1.469,6.719]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.98,0.72],[5.06,7.38,0.58],[8.28,10.59,0.58],[11.49,13.8,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.44,
    sill: true,
    ledge: 4.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "leliegracht-3-amsterdam",
  name: "Leliegracht 3",
  description: "De gevel aan de waterzijde is circa 4,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01525/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
