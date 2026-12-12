// Bilderdijkkade 46 · pand 164265 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164265",
  origin: [119697.05,486901.98],
  groundHeight: 44.36,
  groundSamplePoints: [[8.032,3.296],[8.58,1.988],[7.483,4.604],[9.0,3.702]],
  groundNapM: 1.37,
  parts: [
  {
    vertices: [
      [5.692,5.389,-0.55],
      [7.885,0.155,-0.55],
      [-5.669,-5.43,-0.55],
      [-7.833,-0.103,-0.55],
      [7.232,1.714,-0.55],
      [6.677,-0.341,-0.55],
      [4.484,4.898,-0.55],
      [6.596,3.231,-0.55],
      [7.885,0.155,13.283],
      [7.232,1.714,13.256],
      [7.232,1.714,15.978],
      [6.656,-0.292,15.948],
      [6.596,3.231,13.205],
      [6.596,3.231,15.981],
      [6.677,-0.341,15.948],
      [4.484,4.898,15.957],
      [-7.833,-0.103,15.674],
      [-5.669,-5.43,15.664],
      [4.616,4.552,15.956],
      [5.692,5.389,13.356],
    ],
    faces: [
      [4,1,5],
      [6,2,3],
      [6,0,7],
      [7,4,5],
      [2,6,5],
      [6,7,5],
      [4,9,1],
      [8,1,9],
      [10,11,9],
      [12,13,9],
      [4,7,12],
      [10,9,13],
      [9,4,12],
      [8,5,1],
      [5,8,14],
      [3,16,6],
      [15,6,16],
      [17,3,2],
      [3,17,16],
      [12,18,13],
      [0,19,12],
      [12,7,0],
      [6,15,19],
      [19,0,6],
      [17,2,5],
      [5,14,17],
      [9,11,8],
      [14,8,11],
      [18,12,19],
      [19,15,18],
      [15,16,18],
      [10,13,11],
      [17,14,11],
      [17,18,16],
      [18,11,13],
      [18,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.883,0.158],[5.69,5.39]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.7,0.72],[3.89,5.58,0.65],[6.59,8.28,0.65],[9.29,10.98,0.65],[11.99,13.68,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.32,
    sill: false,
    ledge: 3.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-46-12164265-amsterdam",
  name: "Bilderdijkkade 46 · pand 164265",
  description: "De gevel aan de waterzijde is circa 5,67 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00930/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
