// Vijgepeerpad 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012146713",
  origin: [121949.52,491413.86],
  groundHeight: 44.384,
  groundSamplePoints: [[-4.066,-2.707],[-5.214,-1.193],[-2.919,-4.221],[-4.903,-3.341]],
  groundNapM: 1.394,
  parts: [
  {
    vertices: [
      [-5.001,1.366,-0.55],
      [0.318,5.379,-0.55],
      [4.906,-0.69,-0.55],
      [4.194,-1.224,-0.55],
      [4.698,-1.889,-0.55],
      [0.986,-4.69,-0.55],
      [0.479,-4.019,-0.55],
      [-0.309,-4.614,-0.55],
      [4.627,-0.32,-0.55],
      [0.986,-4.69,6.091],
      [4.698,-1.889,6.01],
      [4.194,-1.224,6.156],
      [-0.309,-4.614,6.255],
      [0.479,-4.019,6.237],
      [-0.309,-4.614,9.321],
      [4.627,-0.32,6.221],
      [4.627,-0.32,9.283],
      [4.906,-0.69,6.14],
      [0.318,5.379,9.234],
      [-5.001,1.366,9.269],
    ],
    faces: [
      [6,0,1],
      [3,8,2],
      [3,4,5],
      [0,6,7],
      [8,3,1],
      [3,5,6],
      [6,1,3],
      [10,5,4],
      [5,10,9],
      [3,11,10],
      [10,4,3],
      [13,7,6],
      [7,13,12],
      [16,12,15],
      [12,16,14],
      [9,6,5],
      [6,9,13],
      [17,3,2],
      [3,17,11],
      [8,15,17],
      [17,2,8],
      [0,19,18],
      [18,1,0],
      [1,18,15],
      [15,8,1],
      [16,15,18],
      [12,0,7],
      [12,14,19],
      [0,12,19],
      [9,10,11],
      [15,12,13],
      [11,17,15],
      [13,9,11],
      [11,15,13],
      [16,18,19],
      [19,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.286,1.137],[-0.695,-4.919]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.82,0.65],[6.83,8.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.24,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "vijgepeerpad-44-amsterdam",
  name: "Vijgepeerpad 44",
  description: "De gevel aan de waterzijde is circa 7,6 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02201/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
