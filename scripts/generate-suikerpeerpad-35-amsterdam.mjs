// Suikerpeerpad 35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012078091",
  origin: [121928.19,491249.18],
  groundHeight: 44.701,
  groundSamplePoints: [[-5.68,-4.52],[-6.533,-3.452],[-4.828,-5.588],[-6.501,-5.175]],
  groundNapM: 1.711,
  parts: [
  {
    vertices: [
      [-2.659,-5.59,-0.55],
      [-5.987,-1.253,-0.55],
      [2.9,5.816,-0.55],
      [6.154,1.836,-0.55],
      [5.989,1.705,-0.55],
      [6.211,1.46,-0.55],
      [-5.987,-1.253,8.886],
      [-2.659,-5.59,8.87],
      [5.989,1.705,8.873],
      [6.154,1.836,8.873],
      [6.211,1.46,8.872],
      [2.9,5.816,8.888],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [7,1,0],
      [1,7,6],
      [3,8,4],
      [8,3,9],
      [4,8,10],
      [10,5,4],
      [2,11,9],
      [9,3,2],
      [7,0,5],
      [5,10,7],
      [1,6,2],
      [11,2,6],
      [8,9,11],
      [7,10,8],
      [11,6,8],
      [7,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.331,-1.542],[-2.92,-5.813]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.55,0.65],[6.56,8.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.83,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "suikerpeerpad-35-amsterdam",
  name: "Suikerpeerpad 35",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00892/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
