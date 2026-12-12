// Gerard Doustraat 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571965",
  origin: [120932.98,485366.58],
  groundHeight: 43.428,
  groundSamplePoints: [[-3.728,-0.567],[-3.858,2.321],[-3.598,-3.456],[-4.777,-0.615]],
  groundNapM: 0.438,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.64,5.255,-0.55],
      [-1.231,6.643,-0.55],
      [2.231,6.306,-0.55],
      [2.455,-6.731,-0.55],
      [-2.119,-6.298,-0.55],
      [1.49,-6.639,-0.55],
      [0.353,-6.532,-0.55],
      [-0.224,6.545,-0.55],
      [2.33,0.507,-0.55],
      [0.353,-6.532,16.43],
      [1.49,-6.639,15.317],
      [2.455,-6.731,12.487],
      [-1.231,6.643,15.725],
      [-2.64,5.255,14.695],
      [-2.119,-6.298,14.705],
      [2.231,6.306,14.026],
      [-0.224,6.545,16.429],
      [2.33,0.507,12.588],
      [2.33,0.507,14.181],
      [1.516,0.752,14.97],
    ],
    faces: [
      [8,4,0],
      [7,0,1],
      [8,7,2],
      [8,3,5],
      [4,8,6],
      [0,7,8],
      [6,8,5],
      [10,6,5],
      [6,10,9],
      [11,5,3],
      [5,11,10],
      [0,13,1],
      [12,1,13],
      [13,0,4],
      [4,14,13],
      [7,16,15],
      [15,2,7],
      [1,12,7],
      [16,7,12],
      [8,17,11],
      [11,3,8],
      [2,15,17],
      [17,8,2],
      [18,17,15],
      [14,4,6],
      [6,9,14],
      [17,18,19],
      [13,14,9],
      [16,12,13],
      [13,9,16],
      [10,11,17],
      [17,19,10],
      [18,15,19],
      [9,10,19],
      [16,19,15],
      [16,9,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.64,5.27],[-2.119,-6.283]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,4.14,0.72],[5.22,7.68,0.58],[8.58,11.03,0.58],[11.93,14.39,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.03,
    sill: true,
    ledge: 4.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "gerard-doustraat-2-amsterdam",
  name: "Gerard Doustraat 2",
  description: "De gevel aan de waterzijde is circa 11,56 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-04_05-35-54_03600/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
