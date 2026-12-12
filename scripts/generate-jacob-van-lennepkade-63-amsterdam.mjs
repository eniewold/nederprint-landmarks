// Jacob van Lennepkade 63 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159186",
  origin: [120061.49,486525.59],
  groundHeight: 43.73,
  groundSamplePoints: [[-3.306,7.134],[-2.149,7.673],[-4.463,6.595],[-3.75,8.085]],
  groundNapM: 0.74,
  parts: [
  {
    vertices: [
      [-5.049,4.843,-0.55],
      [-0.421,7.0,-0.55],
      [5.069,-4.771,-0.55],
      [0.383,-6.958,-0.55],
      [-2.843,5.872,-0.55],
      [-2.406,6.075,-0.55],
      [0.082,5.92,-0.55],
      [-4.419,3.473,-0.55],
      [-2.406,6.075,16.572],
      [-2.406,6.075,13.305],
      [-2.843,5.872,14.449],
      [-2.843,5.872,16.571],
      [-0.421,7.0,13.299],
      [-4.419,3.473,16.475],
      [0.383,-6.958,15.775],
      [-5.049,4.843,13.621],
      [5.069,-4.771,15.785],
      [0.082,5.92,16.503],
      [0.082,5.92,16.397],
      [-3.781,3.916,16.484],
    ],
    faces: [
      [6,4,5],
      [5,1,6],
      [7,2,3],
      [4,7,0],
      [7,4,6],
      [2,7,6],
      [10,11,8],
      [5,4,9],
      [10,8,9],
      [10,9,4],
      [5,9,12],
      [12,1,5],
      [14,7,3],
      [7,14,13],
      [15,0,7],
      [7,13,15],
      [14,3,2],
      [2,16,14],
      [9,8,18],
      [17,18,8],
      [1,12,6],
      [18,6,12],
      [18,17,16],
      [2,6,16],
      [18,16,6],
      [0,15,4],
      [10,4,15],
      [11,10,19],
      [12,9,18],
      [15,13,10],
      [19,10,13],
      [17,8,19],
      [14,16,19],
      [19,13,14],
      [11,19,8],
      [17,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.422,6.988],[-5.05,4.832]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.05,0.72],[5.13,7.5,0.58],[8.4,10.76,0.58],[11.66,14.03,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.67,
    sill: true,
    ledge: 4.57,
    top: {"center":2.55,"width":4.03,"peak":17.86,"eave":14.52,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-63-amsterdam",
  name: "Jacob van Lennepkade 63",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01111/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
