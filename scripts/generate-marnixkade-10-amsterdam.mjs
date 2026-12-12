// Marnixkade 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172880",
  origin: [120577.31,488490.73],
  groundHeight: 43.364,
  groundSamplePoints: [[-7.451,2.927],[-7.98,1.58],[-6.922,4.274],[-8.428,3.311]],
  groundNapM: 0.374,
  parts: [
  {
    vertices: [
      [5.143,-5.13,-0.55],
      [-7.254,-0.261,-0.55],
      [-5.137,5.127,-0.55],
      [7.258,0.26,-0.55],
      [4.303,-4.8,-0.55],
      [6.481,0.565,-0.55],
      [-1.884,3.85,-0.55],
      [3.567,1.709,-0.55],
      [1.435,-3.674,-0.55],
      [-3.9,-1.579,-0.55],
      [-1.884,3.85,17.518],
      [-5.137,5.127,13.616],
      [-7.254,-0.261,13.557],
      [-3.9,-1.579,17.581],
      [5.143,-5.13,11.66],
      [7.258,0.26,11.541],
      [4.303,-4.8,13.327],
      [4.303,-4.8,13.868],
      [6.481,0.565,13.085],
      [6.481,0.565,13.745],
      [3.567,1.709,17.567],
      [1.435,-3.674,17.629],
    ],
    faces: [
      [5,3,0],
      [1,6,9],
      [6,1,2],
      [5,4,7],
      [4,5,0],
      [7,9,6],
      [8,7,4],
      [9,7,8],
      [2,11,6],
      [10,6,11],
      [12,1,9],
      [9,13,12],
      [3,15,0],
      [14,0,15],
      [12,2,1],
      [2,12,11],
      [14,4,0],
      [4,14,16],
      [18,19,16],
      [17,16,19],
      [7,20,18],
      [18,5,7],
      [19,18,20],
      [5,18,15],
      [15,3,5],
      [16,8,4],
      [16,17,21],
      [8,16,21],
      [13,9,8],
      [8,21,13],
      [6,10,7],
      [20,7,10],
      [16,14,15],
      [15,18,16],
      [17,19,21],
      [20,21,19],
      [21,20,13],
      [10,13,20],
      [12,10,11],
      [10,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.136,5.128],[-7.253,-0.261]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.88,0.72],[4.96,7.2,0.58],[8.1,10.34,0.58],[11.24,13.48,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.12,
    sill: true,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-10-amsterdam",
  name: "Marnixkade 10",
  description: "De gevel aan de waterzijde is circa 5,79 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02219/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
