// Leidsekade 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174458",
  origin: [120391.34,486592.63],
  groundHeight: 43.478,
  groundSamplePoints: [[-7.616,-3.634],[-8.438,-2.366],[-6.795,-4.902],[-8.497,-4.205]],
  groundNapM: 0.488,
  parts: [
  {
    vertices: [
      [7.653,-0.084,-0.55],
      [-4.839,-5.438,-0.55],
      [-8.127,-0.367,-0.55],
      [5.209,5.65,-0.55],
      [6.453,2.731,-0.55],
      [-6.463,-2.933,-0.55],
      [-6.463,-2.933,20.597],
      [-4.839,-5.438,17.236],
      [-8.127,-0.367,17.296],
      [5.209,5.65,17.175],
      [6.453,2.731,20.644],
      [7.653,-0.084,17.151],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,9],
      [9,3,2],
      [3,9,4],
      [10,4,9],
      [11,1,0],
      [1,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [7,10,6],
      [10,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.127,-0.364],[-4.84,-5.436]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.96,0.72],[5.04,7.42,0.58],[8.32,10.69,0.58],[11.59,13.97,0.58],[14.87,17.24,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.88,
    sill: true,
    ledge: 4.48,
    top: {"center":3.02,"width":4.96,"peak":24.49,"eave":17.73,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekade-55-amsterdam",
  name: "Leidsekade 55",
  description: "De gevel aan de waterzijde is circa 6,04 m breed met halsgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00256/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
