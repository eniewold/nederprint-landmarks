// Herengracht 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179682",
  origin: [121218.08,487870.8],
  groundHeight: 43.333,
  groundSamplePoints: [[-7.99,5.465],[-8.676,4.218],[-7.304,6.713],[-8.91,5.971]],
  groundNapM: 0.343,
  parts: [
  {
    vertices: [
      [-8.178,2.306,-0.55],
      [-8.15,2.389,-0.55],
      [-5.433,7.295,-0.55],
      [8.322,-2.454,-0.55],
      [5.305,-7.253,-0.55],
      [6.907,-4.704,-0.55],
      [-6.748,4.92,-0.55],
      [-8.178,2.306,14.376],
      [5.305,-7.253,14.265],
      [6.907,-4.704,19.545],
      [-6.748,4.92,19.578],
      [-8.15,2.389,14.524],
      [-5.433,7.295,14.687],
      [8.322,-2.454,14.735],
    ],
    faces: [
      [6,3,5],
      [5,4,0],
      [0,1,6],
      [3,6,2],
      [5,0,6],
      [8,0,4],
      [0,8,7],
      [5,9,8],
      [8,4,5],
      [11,6,1],
      [6,11,10],
      [12,2,6],
      [6,10,12],
      [7,1,0],
      [1,7,11],
      [3,13,5],
      [9,5,13],
      [2,12,3],
      [13,3,12],
      [11,7,8],
      [8,9,10],
      [10,11,8],
      [10,9,12],
      [13,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.435,7.31],[-8.179,2.32]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.01,0.72],[4.09,5.58,0.58],[6.48,7.97,0.58],[8.87,10.37,0.58],[11.27,12.76,0.58],[13.66,15.15,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.51,
    sill: true,
    ledge: 3.25,
    top: {"center":2.85,"width":4.61,"peak":22.15,"eave":15.36,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-71-amsterdam",
  name: "Herengracht 71",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met halsgevel. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00841/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
