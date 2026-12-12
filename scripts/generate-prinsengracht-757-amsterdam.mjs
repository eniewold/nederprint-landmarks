// Prinsengracht 757 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169627",
  origin: [120904.34,486355.02],
  groundHeight: 43.778,
  groundSamplePoints: [[-8.485,-7.753],[-9.545,-6.598],[-7.425,-8.908],[-9.258,-8.463]],
  groundNapM: 0.788,
  parts: [
  {
    vertices: [
      [5.435,9.153,-0.55],
      [9.618,4.593,-0.55],
      [-5.371,-9.157,-0.55],
      [-9.61,-4.537,-0.55],
      [3.374,7.278,-0.55],
      [8.122,3.22,-0.55],
      [-7.381,-6.966,-0.55],
      [5.435,9.153,4.1],
      [3.374,7.278,4.109],
      [5.788,5.214,12.407],
      [5.788,5.214,4.195],
      [3.374,7.278,7.156],
      [-9.61,-4.537,6.92],
      [9.618,4.593,4.271],
      [-7.381,-6.966,12.41],
      [-5.371,-9.157,7.428],
      [8.122,3.22,7.299],
      [8.122,3.22,4.279],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [4,8,7],
      [7,0,4],
      [8,11,10],
      [9,10,11],
      [3,12,8],
      [8,4,3],
      [11,8,12],
      [0,7,1],
      [13,1,7],
      [12,3,6],
      [6,14,12],
      [15,6,2],
      [6,15,14],
      [10,9,16],
      [16,17,10],
      [13,5,1],
      [5,13,17],
      [17,2,5],
      [17,16,15],
      [2,17,15],
      [11,12,14],
      [14,9,11],
      [8,10,7],
      [13,7,10],
      [17,13,10],
      [15,16,9],
      [9,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.61,-4.53],[-5.37,-9.15]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.33,4.23,0.72],[5.77,7.89,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.26,
    sill: true,
    ledge: 4.94,
    top: {"center":3.14,"width":5.19,"peak":12.2,"eave":8.11,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-757-amsterdam",
  name: "Prinsengracht 757",
  description: "De gevel aan de waterzijde is circa 6,27 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02653/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
