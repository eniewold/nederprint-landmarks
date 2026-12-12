// Stettineiland 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247640",
  origin: [120352.28,489647.5],
  groundHeight: 43.27,
  groundSamplePoints: [[2.514,2.1],[-2.516,-2.095]],
  groundNapM: 0.28,
  parts: [
  {
    vertices: [
      [-5.161,3.201,-0.55],
      [-2.208,5.66,-0.55],
      [5.16,-3.182,-0.55],
      [2.204,-5.66,-0.55],
      [3.509,-1.201,-0.55],
      [0.411,-3.504,-0.55],
      [-2.657,0.188,-0.55],
      [0.301,2.649,-0.55],
      [-5.161,3.201,10.66],
      [-2.657,0.188,14.222],
      [0.411,-3.504,7.15],
      [0.411,-3.504,9.941],
      [-2.208,5.66,10.666],
      [0.301,2.649,14.229],
      [2.204,-5.66,7.508],
      [5.16,-3.182,8.146],
      [3.509,-1.201,7.816],
      [3.509,-1.201,9.759],
    ],
    faces: [
      [7,0,1],
      [5,7,4],
      [4,2,3],
      [7,5,6],
      [0,7,6],
      [5,4,3],
      [8,0,6],
      [6,9,8],
      [10,6,5],
      [10,11,9],
      [6,10,9],
      [0,8,1],
      [12,1,8],
      [1,12,7],
      [13,7,12],
      [10,5,3],
      [3,14,10],
      [14,3,2],
      [2,15,14],
      [4,16,2],
      [15,2,16],
      [11,10,16],
      [16,17,11],
      [7,13,16],
      [16,4,7],
      [17,16,13],
      [8,9,13],
      [13,12,8],
      [14,15,16],
      [16,10,14],
      [9,11,13],
      [17,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.208,5.657],[-5.16,3.199]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.59,0.72],[3.78,5.34,0.65],[6.35,7.9,0.65],[8.91,10.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.11,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-19-amsterdam",
  name: "Stettineiland 19",
  description: "De gevel aan de waterzijde is circa 3,84 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_54_42_00122/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
