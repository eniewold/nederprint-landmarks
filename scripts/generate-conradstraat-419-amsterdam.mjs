// Conradstraat 419 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185679",
  origin: [123838.9,487102.95],
  groundHeight: 44.027,
  groundSamplePoints: [[-3.296,6.074],[-2.82,6.545],[-3.772,5.602],[-4.035,6.82]],
  groundNapM: 1.037,
  courts: 0,
  parts: [
  {
    vertices: [
      [5.575,-0.953,-0.55],
      [0.77,-5.729,-0.55],
      [-5.359,0.482,-0.55],
      [-2.472,3.342,-0.55],
      [-3.296,4.174,-0.55],
      [-1.393,6.06,-0.55],
      [2.584,2.057,-0.55],
      [2.976,1.662,-0.55],
      [3.116,-3.398,-0.55],
      [-2.258,-2.661,-0.55],
      [5.575,-0.953,7.891],
      [2.976,1.662,7.938],
      [3.116,-3.398,5.664],
      [-3.296,4.174,4.779],
      [-2.472,3.342,5.507],
      [-1.393,6.06,4.77],
      [-5.359,0.482,5.521],
      [0.77,-5.729,5.638],
      [2.584,2.057,8.277],
      [-2.258,-2.661,8.265],
    ],
    faces: [
      [3,4,5],
      [9,6,7],
      [7,0,8],
      [8,1,9],
      [9,2,3],
      [6,3,5],
      [7,8,9],
      [6,9,3],
      [7,11,10],
      [10,0,7],
      [12,8,0],
      [0,10,12],
      [13,4,3],
      [3,14,13],
      [4,13,15],
      [15,5,4],
      [2,16,14],
      [14,3,2],
      [17,1,8],
      [8,12,17],
      [6,18,11],
      [11,7,6],
      [17,9,1],
      [9,17,19],
      [16,2,9],
      [9,19,16],
      [5,15,6],
      [18,6,15],
      [12,10,11],
      [11,18,19],
      [17,12,19],
      [11,19,12],
      [16,19,14],
      [15,13,14],
      [18,14,19],
      [18,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.598,5.198],[-5.332,0.508]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.62,0.72],[3.81,5.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.79,
    sill: false,
    ledge: 3.14,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "conradstraat-419-amsterdam",
  name: "Conradstraat 419",
  description: "De gevel aan de waterzijde is circa 6,66 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01825/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
