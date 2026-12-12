// Jacob van Lennepkade 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164400",
  origin: [120176.36,486578.95],
  groundHeight: 43.357,
  groundSamplePoints: [[-3.486,7.581],[-2.118,8.196],[-4.855,6.966],[-3.916,8.539]],
  groundNapM: 0.367,
  parts: [
  {
    vertices: [
      [-5.669,5.117,-0.55],
      [-0.241,7.675,-0.55],
      [5.749,-6.171,-0.55],
      [3.211,-7.364,-0.55],
      [2.41,-5.774,-0.55],
      [-0.141,-6.894,-0.55],
      [-5.326,4.372,-0.55],
      [0.098,6.892,-0.55],
      [-5.669,5.117,13.467],
      [-5.326,4.372,15.836],
      [2.41,-5.774,16.481],
      [3.211,-7.364,16.572],
      [5.749,-6.171,16.59],
      [-0.141,-6.894,16.46],
      [-0.241,7.675,13.412],
      [0.098,6.892,15.877],
    ],
    faces: [
      [7,0,1],
      [4,7,2],
      [2,3,4],
      [4,5,6],
      [0,7,6],
      [7,4,6],
      [8,0,6],
      [6,9,8],
      [10,4,3],
      [3,11,10],
      [11,3,2],
      [2,12,11],
      [9,6,5],
      [5,13,9],
      [0,8,14],
      [14,1,0],
      [13,5,4],
      [4,10,13],
      [1,14,7],
      [15,7,14],
      [7,15,2],
      [12,2,15],
      [8,9,14],
      [15,14,9],
      [10,11,12],
      [9,13,10],
      [12,15,10],
      [9,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.196,7.579],[-5.67,5.12]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.14,0.72],[5.22,7.66,0.58],[8.56,11.01,0.58],[11.91,14.36,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.0,
    sill: true,
    ledge: 4.66,
    top: {"center":3.0,"width":4.92,"peak":17.39,"eave":14.85,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-21-amsterdam",
  name: "Jacob van Lennepkade 21",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01464/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
