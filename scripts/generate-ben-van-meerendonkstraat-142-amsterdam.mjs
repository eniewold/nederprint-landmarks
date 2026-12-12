// Ben van Meerendonkstraat 142 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252097",
  origin: [129367.29,484668.81],
  groundHeight: 44.713,
  groundSamplePoints: [[-5.189,-5.906],[-4.174,-6.797],[-6.204,-5.015],[-5.882,-6.695]],
  groundNapM: 1.723,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.271,6.688,-0.55],
      [2.818,6.208,-0.55],
      [6.056,3.34,-0.55],
      [5.635,2.884,-0.55],
      [5.938,2.673,-0.55],
      [-2.267,-6.672,-0.55],
      [-6.329,-3.107,-0.55],
      [-1.007,-5.236,-0.55],
      [-5.637,-2.319,-0.55],
      [-5.637,-2.319,9.579],
      [-5.637,-2.319,6.741],
      [-1.007,-5.236,6.669],
      [-1.007,-5.236,9.607],
      [-2.267,-6.672,6.62],
      [-6.329,-3.107,6.714],
      [2.271,6.688,9.668],
      [6.056,3.34,9.688],
      [2.818,6.208,9.671],
      [5.635,2.884,9.683],
      [5.938,2.673,9.685],
    ],
    faces: [
      [1,2,3],
      [3,4,7],
      [8,5,6],
      [8,0,1],
      [1,3,7],
      [5,8,7],
      [8,1,7],
      [12,10,11],
      [10,12,9],
      [7,11,13],
      [13,5,7],
      [13,6,5],
      [6,13,14],
      [14,8,6],
      [8,14,10],
      [10,0,8],
      [10,9,15],
      [0,10,15],
      [1,17,2],
      [16,2,17],
      [2,16,18],
      [18,3,2],
      [3,18,4],
      [19,4,18],
      [4,19,11],
      [11,7,4],
      [12,11,19],
      [0,15,1],
      [17,1,15],
      [13,11,10],
      [10,14,13],
      [18,16,17],
      [12,19,18],
      [15,9,17],
      [18,17,12],
      [9,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.329,-3.109],[-2.268,-6.674]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,5.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.61,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-142-amsterdam",
  name: "Ben van Meerendonkstraat 142",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02799/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
