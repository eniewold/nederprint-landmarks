// Reguliersgracht 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178771",
  origin: [121556.69,486403.56],
  groundHeight: 44.462,
  groundSamplePoints: [[-6.196,-0.155],[-6.26,1.139],[-6.132,-1.448],[-7.245,-0.207]],
  groundNapM: 1.472,
  parts: [
  {
    vertices: [
      [-4.719,-2.668,-0.55],
      [-4.975,2.504,-0.55],
      [4.634,2.747,-0.55],
      [4.759,1.248,-0.55],
      [4.975,-2.536,-0.55],
      [-4.856,0.106,-0.55],
      [4.803,0.475,-0.55],
      [-4.975,2.504,10.333],
      [-4.856,0.106,14.519],
      [4.634,2.747,10.7],
      [4.759,1.248,13.319],
      [4.803,0.475,14.672],
      [-4.719,-2.668,9.985],
      [4.975,-2.536,9.752],
    ],
    faces: [
      [3,1,2],
      [5,6,0],
      [6,4,0],
      [1,3,5],
      [6,5,3],
      [7,1,5],
      [5,8,7],
      [1,7,2],
      [9,2,7],
      [2,9,3],
      [10,3,9],
      [3,10,6],
      [11,6,10],
      [13,0,4],
      [0,13,12],
      [6,11,13],
      [13,4,6],
      [12,5,0],
      [5,12,8],
      [7,8,10],
      [10,9,7],
      [11,10,8],
      [11,12,13],
      [12,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.976,2.499],[-4.719,-2.675]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.09,0.72],[5.17,7.42,0.58],[8.32,10.56,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.2,
    sill: true,
    ledge: 4.61,
    top: {"center":2.59,"width":4.1,"peak":17.38,"eave":11.05,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-5-amsterdam",
  name: "Reguliersgracht 5",
  description: "De gevel aan de waterzijde is circa 5,18 m breed met halsgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02061/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
