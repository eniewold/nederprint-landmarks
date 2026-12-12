// Keizersgracht 665 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178665",
  origin: [121566.14,486315.89],
  groundHeight: 44.121,
  groundSamplePoints: [[1.809,-5.507],[2.973,-5.124],[2.138,-6.504],[0.974,-6.887]],
  groundNapM: 1.131,
  parts: [
  {
    vertices: [
      [-0.939,-4.978,-0.55],
      [-3.888,4.825,-0.55],
      [-1.521,4.954,-0.55],
      [-1.099,3.104,-0.55],
      [1.686,3.967,-0.55],
      [3.713,-3.446,-0.55],
      [1.181,3.811,-0.55],
      [1.584,-4.147,-0.55],
      [-3.148,2.364,-0.55],
      [1.686,3.967,9.805],
      [1.181,3.811,10.292],
      [1.181,3.811,10.742],
      [-1.099,3.104,10.273],
      [-1.521,4.954,7.465],
      [-3.888,4.825,6.588],
      [-3.148,2.364,10.402],
      [-0.939,-4.978,10.166],
      [1.584,-4.147,14.523],
      [1.275,3.52,10.746],
      [3.713,-3.446,10.546],
      [0.062,0.498,14.48],
    ],
    faces: [
      [5,6,4],
      [6,5,7],
      [7,0,8],
      [8,1,2],
      [6,7,3],
      [8,2,3],
      [3,7,8],
      [10,11,9],
      [4,6,9],
      [10,9,6],
      [2,13,3],
      [12,3,13],
      [1,14,2],
      [13,2,14],
      [14,1,8],
      [8,15,14],
      [16,0,7],
      [7,17,16],
      [11,10,18],
      [4,9,5],
      [19,5,9],
      [16,8,0],
      [8,16,15],
      [19,7,5],
      [7,19,17],
      [3,12,6],
      [10,6,12],
      [9,11,18],
      [17,19,20],
      [18,20,19],
      [9,18,19],
      [20,15,16],
      [16,17,20],
      [13,14,15],
      [18,10,12],
      [15,20,12],
      [12,13,15],
      [18,12,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.939,-4.99],[3.714,-3.459]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.17,0.72],[5.25,7.57,0.58],[8.47,10.79,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.43,
    sill: true,
    ledge: 4.69,
    top: {"center":2.45,"width":3.82,"peak":14.17,"eave":11.28,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-665-amsterdam",
  name: "Keizersgracht 665",
  description: "De gevel aan de waterzijde is circa 4,9 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01035/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
