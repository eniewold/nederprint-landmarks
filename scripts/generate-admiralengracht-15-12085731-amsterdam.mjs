// Admiralengracht 15 · pand 085731 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012085731",
  origin: [118920.72,486508.94],
  groundHeight: 43.726,
  groundSamplePoints: [[6.469,-0.562],[6.63,-2.159],[6.308,1.034],[7.514,-0.457]],
  groundNapM: 0.736,
  parts: [
  {
    vertices: [
      [-4.934,-0.767,-0.55],
      [-5.458,4.409,-0.55],
      [0.271,4.901,-0.55],
      [0.49,2.162,-0.55],
      [4.805,2.486,-0.55],
      [5.449,-3.898,-0.55],
      [-2.514,-4.668,-0.55],
      [-2.928,-0.564,-0.55],
      [5.328,-2.7,-0.55],
      [-2.65,-3.323,-0.55],
      [0.49,2.162,14.274],
      [0.271,4.901,14.272],
      [4.805,2.486,14.333],
      [-5.458,4.409,14.193],
      [-4.934,-0.767,14.198],
      [-2.928,-0.564,14.226],
      [-2.514,-4.668,15.009],
      [5.449,-3.898,15.14],
      [5.328,-2.7,14.338],
      [5.328,-2.7,15.183],
      [-2.65,-3.323,15.057],
      [-2.65,-3.323,14.228],
    ],
    faces: [
      [3,1,2],
      [3,4,8],
      [8,5,6],
      [1,3,7],
      [1,7,0],
      [9,8,6],
      [7,3,9],
      [8,9,3],
      [2,11,3],
      [10,3,11],
      [3,10,4],
      [12,4,10],
      [13,1,0],
      [0,14,13],
      [14,0,7],
      [7,15,14],
      [1,13,2],
      [11,2,13],
      [16,6,5],
      [5,17,16],
      [18,19,17],
      [5,8,18],
      [18,17,5],
      [21,9,6],
      [21,16,20],
      [16,21,6],
      [21,20,18],
      [19,18,20],
      [4,12,8],
      [18,8,12],
      [15,7,9],
      [9,21,15],
      [16,17,19],
      [19,20,16],
      [13,14,15],
      [10,11,13],
      [18,12,10],
      [15,21,10],
      [10,13,15],
      [18,10,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.448,-3.89],[4.804,2.494]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.57,0.65],[6.58,8.26,0.65],[9.27,10.96,0.65],[11.97,13.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.29,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-15-12085731-amsterdam",
  name: "Admiralengracht 15 · pand 085731",
  description: "De gevel aan de waterzijde is circa 6,42 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00743/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
