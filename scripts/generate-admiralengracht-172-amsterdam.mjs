// Admiralengracht 172 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108800",
  origin: [118903.92,487120.56],
  groundHeight: 43.731,
  groundSamplePoints: [[-6.492,-1.152],[-6.757,0.339],[-6.227,-2.644],[-7.526,-1.336]],
  groundNapM: 0.741,
  parts: [
  {
    vertices: [
      [-4.632,-3.906,-0.55],
      [-5.692,2.06,-0.55],
      [4.628,3.892,-0.55],
      [5.661,-1.93,-0.55],
      [5.563,-1.943,-0.55],
      [5.586,-2.093,-0.55],
      [-5.692,2.06,12.811],
      [-4.632,-3.906,12.89],
      [5.586,-2.093,12.737],
      [5.563,-1.943,12.735],
      [4.628,3.892,12.656],
      [5.661,-1.93,12.733],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [6,1,0],
      [0,7,6],
      [8,0,5],
      [0,8,7],
      [4,9,5],
      [8,5,9],
      [1,6,10],
      [10,2,1],
      [11,4,3],
      [4,11,9],
      [2,10,3],
      [11,3,10],
      [7,8,9],
      [10,6,9],
      [9,11,10],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.692,2.067],[-4.633,-3.9]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,6.18,0.65],[7.19,9.16,0.65],[10.17,12.14,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.78,
    sill: false,
    ledge: 3.53,
    top: {"center":3.03,"width":4.98,"peak":15.73,"eave":12.63,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-172-amsterdam",
  name: "Admiralengracht 172",
  description: "De gevel aan de waterzijde is circa 6,06 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track68_Sphere_00008/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
