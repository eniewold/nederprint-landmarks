// Admiralengracht 7–9 · pand 073694 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073694",
  origin: [118923.64,486483.03],
  groundHeight: 44.05,
  groundSamplePoints: [[6.051,0.557],[5.737,3.673],[6.366,-2.559],[7.096,0.662]],
  groundNapM: 1.06,
  parts: [
  {
    vertices: [
      [5.338,-5.819,-0.55],
      [-3.386,-6.568,-0.55],
      [-3.692,-3.54,-0.55],
      [-4.936,-3.666,-0.55],
      [-5.6,2.883,-0.55],
      [-4.356,3.009,-0.55],
      [-4.662,5.804,-0.55],
      [4.079,6.644,-0.55],
      [-4.936,-3.666,14.66],
      [-3.692,-3.54,14.665],
      [-4.662,5.804,14.679],
      [-4.356,3.009,14.675],
      [4.079,6.644,14.713],
      [-3.386,-6.568,14.661],
      [5.338,-5.819,14.695],
      [-5.6,2.883,14.67],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [7,0,2],
      [3,5,2],
      [5,7,2],
      [8,3,2],
      [2,9,8],
      [11,6,5],
      [6,11,10],
      [6,10,7],
      [12,7,10],
      [13,1,0],
      [0,14,13],
      [13,2,1],
      [2,13,9],
      [4,15,5],
      [11,5,15],
      [8,4,3],
      [4,8,15],
      [7,12,14],
      [14,0,7],
      [9,13,14],
      [15,8,11],
      [12,10,11],
      [9,14,12],
      [9,11,8],
      [9,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.337,-5.81],[4.079,6.653]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,2.77,0.72],[3.96,5.71,0.65],[6.72,8.48,0.65],[9.49,11.25,0.65],[12.26,14.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.66,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-79-12073694-amsterdam",
  name: "Admiralengracht 7–9 · pand 073694",
  description: "De gevel aan de waterzijde is circa 12,53 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00748/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
