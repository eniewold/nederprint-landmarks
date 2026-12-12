// Herengracht 356 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176586",
  origin: [120886.16,486892.57],
  groundHeight: 44.512,
  groundSamplePoints: [[8.836,-0.278],[8.922,0.669],[8.75,-1.226],[9.882,-0.374]],
  groundNapM: 1.522,
  parts: [
  {
    vertices: [
      [7.32,-2.036,-0.55],
      [6.51,-2.695,-0.55],
      [-7.366,-1.744,-0.55],
      [-7.242,-1.032,-0.55],
      [-7.522,-1.017,-0.55],
      [-7.279,2.725,-0.55],
      [7.664,1.755,-0.55],
      [7.26,1.781,-0.55],
      [7.555,0.557,-0.55],
      [7.664,1.755,10.804],
      [7.26,1.781,11.335],
      [7.166,0.601,12.915],
      [7.166,0.601,11.534],
      [7.26,1.781,12.852],
      [-7.279,2.725,12.964],
      [-7.366,-1.744,13.2],
      [6.51,-2.695,13.096],
      [7.32,-2.036,13.052],
      [-7.242,-1.032,13.161],
      [-7.522,-1.017,13.164],
      [7.555,0.557,12.913],
      [7.555,0.557,11.024],
    ],
    faces: [
      [7,6,8],
      [8,0,1],
      [1,2,3],
      [3,4,5],
      [1,7,8],
      [7,1,3],
      [7,3,5],
      [7,10,9],
      [9,6,7],
      [10,13,12],
      [11,12,13],
      [5,14,10],
      [10,7,5],
      [13,10,14],
      [16,2,1],
      [2,16,15],
      [17,1,0],
      [1,17,16],
      [18,3,2],
      [2,15,18],
      [18,4,3],
      [4,18,19],
      [14,5,4],
      [4,19,14],
      [12,11,20],
      [20,21,12],
      [6,9,8],
      [21,8,9],
      [21,20,17],
      [0,8,21],
      [21,17,0],
      [10,12,21],
      [21,9,10],
      [15,16,18],
      [14,19,18],
      [11,13,14],
      [17,20,11],
      [18,16,11],
      [11,14,18],
      [17,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.319,-2.051],[7.664,1.739]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,4.36,0.72],[5.44,8.24,0.58],[9.14,11.94,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.86,
    sill: true,
    ledge: 5.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-356-amsterdam",
  name: "Herengracht 356",
  description: "De gevel aan de waterzijde is circa 3,81 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01732/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
