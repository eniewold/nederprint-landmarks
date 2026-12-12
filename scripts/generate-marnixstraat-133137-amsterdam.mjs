// Marnixstraat 133–137 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173373",
  origin: [120510.45,488186.51],
  groundHeight: 42.976,
  groundSamplePoints: [[7.515,-2.954],[6.14,-6.463],[8.891,0.554],[8.493,-3.338]],
  groundNapM: -0.014,
  parts: [
  {
    vertices: [
      [3.506,-9.477,-0.55],
      [-9.009,-4.557,-0.55],
      [-3.494,9.47,-0.55],
      [9.009,4.557,-0.55],
      [-7.879,-1.683,-0.55],
      [7.499,5.149,-0.55],
      [7.627,1.031,-0.55],
      [-7.904,-4.992,-0.55],
      [9.009,4.557,14.079],
      [7.499,5.149,13.881],
      [6.402,2.293,16.519],
      [6.402,2.293,13.614],
      [7.499,5.149,16.514],
      [-3.494,9.47,16.613],
      [-7.879,-1.683,14.764],
      [-7.879,-1.683,16.634],
      [7.627,1.031,16.507],
      [7.627,1.031,13.746],
      [3.506,-9.477,16.527],
      [-9.009,-4.557,14.636],
      [-7.904,-4.992,16.63],
      [-7.835,-4.803,16.629],
    ],
    faces: [
      [6,2,5],
      [5,3,6],
      [4,0,7],
      [7,1,4],
      [2,6,4],
      [0,4,6],
      [5,9,3],
      [8,3,9],
      [9,12,10],
      [10,11,9],
      [14,2,4],
      [14,15,13],
      [2,14,13],
      [11,10,17],
      [16,17,10],
      [3,8,17],
      [17,6,3],
      [2,13,9],
      [9,5,2],
      [12,9,13],
      [17,16,18],
      [0,6,17],
      [17,18,0],
      [19,1,7],
      [7,20,19],
      [18,7,0],
      [7,18,20],
      [19,4,1],
      [4,19,14],
      [15,14,21],
      [9,11,8],
      [17,8,11],
      [13,15,10],
      [10,12,13],
      [18,16,10],
      [21,20,18],
      [10,15,18],
      [21,18,15],
      [19,21,14],
      [21,19,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.507,-9.478],[9.01,4.555]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.3,0.72],[4.49,6.76,0.65],[7.77,10.03,0.65],[11.04,13.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.94,
    sill: false,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-133137-amsterdam",
  name: "Marnixstraat 133–137",
  description: "De gevel aan de waterzijde is circa 15,07 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01292/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
