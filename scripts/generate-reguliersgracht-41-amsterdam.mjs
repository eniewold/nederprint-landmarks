// Reguliersgracht 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178589",
  origin: [121560.9,486246.04],
  groundHeight: 44.215,
  groundSamplePoints: [[-4.542,-0.126],[-4.514,-1.586],[-4.571,1.334],[-5.592,-0.147]],
  groundNapM: 1.225,
  parts: [
  {
    vertices: [
      [-3.25,2.833,-0.55],
      [2.182,3.395,-0.55],
      [4.0,-2.656,-0.55],
      [-3.035,-3.014,-0.55],
      [-3.135,-3.008,-0.55],
      [3.184,0.061,-0.55],
      [-3.194,-0.054,-0.55],
      [2.182,3.395,7.157],
      [-3.25,2.833,7.743],
      [-3.194,-0.054,12.353],
      [4.0,-2.656,8.094],
      [3.184,0.061,12.535],
      [-3.035,-3.014,7.515],
      [-3.135,-3.008,7.526],
    ],
    faces: [
      [5,2,3],
      [3,4,6],
      [6,0,1],
      [6,5,3],
      [5,6,1],
      [0,8,7],
      [7,1,0],
      [8,0,6],
      [6,9,8],
      [5,11,10],
      [10,2,5],
      [12,3,2],
      [2,10,12],
      [1,7,5],
      [11,5,7],
      [13,6,4],
      [6,13,9],
      [12,4,3],
      [4,12,13],
      [8,9,7],
      [11,7,9],
      [11,12,10],
      [12,11,9],
      [12,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.25,2.821],[-3.135,-3.02]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.58,0.72],[5.66,7.92,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.56,
    sill: true,
    ledge: 5.1,
    top: {"center":2.92,"width":4.76,"peak":15.12,"eave":8.41,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-41-amsterdam",
  name: "Reguliersgracht 41",
  description: "De gevel aan de waterzijde is circa 5,84 m breed met halsgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02029/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
