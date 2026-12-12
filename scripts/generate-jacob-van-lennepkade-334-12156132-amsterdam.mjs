// Jacob van Lennepkade 334 · pand 156132 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156132",
  origin: [119240.27,486252.91],
  groundHeight: 43.518,
  groundSamplePoints: [[4.337,-7.748],[5.881,-7.162],[2.793,-8.334],[4.71,-8.73]],
  groundNapM: 0.528,
  parts: [
  {
    vertices: [
      [6.035,-2.923,-0.55],
      [6.947,-5.326,-0.55],
      [0.77,-7.67,-0.55],
      [-1.074,-2.81,-0.55],
      [-2.902,-2.009,-0.55],
      [-3.097,-2.026,-0.55],
      [-5.372,-2.923,-0.55],
      [-6.03,-1.103,-0.55],
      [-6.095,-1.127,-0.55],
      [-7.776,3.308,-0.55],
      [2.113,7.134,-0.55],
      [-3.097,-2.026,3.862],
      [-2.902,-2.009,3.862],
      [-7.776,3.308,3.88],
      [-6.095,-1.127,3.87],
      [-6.03,-1.103,3.87],
      [-5.372,-2.923,3.866],
      [2.113,7.134,3.863],
      [-1.074,-2.81,3.857],
      [0.77,-7.67,3.846],
      [6.947,-5.326,3.835],
      [6.035,-2.923,3.84],
    ],
    faces: [
      [0,1,2],
      [5,6,7],
      [7,8,9],
      [3,10,0],
      [0,2,3],
      [4,5,7],
      [4,9,10],
      [10,3,4],
      [9,4,7],
      [11,5,4],
      [4,12,11],
      [14,9,8],
      [9,14,13],
      [14,8,7],
      [7,15,14],
      [16,7,6],
      [7,16,15],
      [11,6,5],
      [6,11,16],
      [9,13,17],
      [17,10,9],
      [18,4,3],
      [4,18,12],
      [19,3,2],
      [3,19,18],
      [0,21,20],
      [20,1,0],
      [20,2,1],
      [2,20,19],
      [10,17,21],
      [21,0,10],
      [19,20,21],
      [15,16,11],
      [13,14,15],
      [21,17,18],
      [18,19,21],
      [15,11,12],
      [17,13,12],
      [12,18,17],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.77,-7.658],[6.946,-5.314]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.16,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.8,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-334-12156132-amsterdam",
  name: "Jacob van Lennepkade 334 · pand 156132",
  description: "De gevel aan de waterzijde is circa 6,61 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00270/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
