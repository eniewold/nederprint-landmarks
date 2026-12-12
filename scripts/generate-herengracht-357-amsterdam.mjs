// Herengracht 357 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171892",
  origin: [120945.86,486916.09],
  groundHeight: 43.977,
  groundSamplePoints: [[-6.931,0.574],[-7.01,-0.735],[-6.852,1.884],[-7.979,0.637]],
  groundNapM: 0.987,
  parts: [
  {
    vertices: [
      [5.402,-3.03,-0.55],
      [-5.74,-2.111,-0.55],
      [-5.424,3.127,-0.55],
      [5.887,2.037,-0.55],
      [5.622,-0.736,-0.55],
      [2.777,-2.814,-0.55],
      [1.961,2.415,-0.55],
      [2.762,0.053,15.421],
      [2.762,0.053,6.933],
      [1.961,2.415,7.643],
      [1.961,2.415,15.452],
      [3.456,-0.138,15.397],
      [3.456,-0.138,12.419],
      [3.456,-0.138,6.185],
      [-5.424,3.127,15.703],
      [-5.74,-2.111,15.706],
      [5.887,2.037,3.366],
      [5.402,-3.03,12.532],
      [5.622,-0.736,3.854],
      [5.622,-0.736,12.503],
      [2.777,-2.814,12.438],
      [2.777,-2.814,15.416],
    ],
    faces: [
      [4,0,5],
      [6,1,2],
      [6,3,4],
      [1,6,5],
      [5,6,4],
      [9,10,7],
      [7,8,9],
      [8,7,12],
      [12,13,8],
      [11,12,7],
      [14,2,1],
      [1,15,14],
      [6,9,16],
      [16,3,6],
      [18,19,17],
      [0,4,18],
      [18,17,0],
      [20,5,0],
      [0,17,20],
      [2,14,9],
      [9,6,2],
      [10,9,14],
      [20,1,5],
      [20,21,15],
      [1,20,15],
      [13,12,19],
      [19,18,13],
      [12,11,20],
      [21,20,11],
      [3,16,4],
      [18,4,16],
      [17,19,20],
      [12,20,19],
      [14,15,10],
      [7,10,15],
      [21,11,7],
      [21,7,15],
      [9,8,13],
      [18,16,13],
      [9,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.425,3.112],[-5.741,-2.126]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.97,0.72],[4.16,6.11,0.65],[7.12,9.08,0.65],[10.09,12.05,0.65],[13.06,15.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.66,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-357-amsterdam",
  name: "Herengracht 357",
  description: "De gevel aan de waterzijde is circa 5,25 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01938/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
