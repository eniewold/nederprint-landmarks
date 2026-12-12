// Wim Noordhoekkade 664 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244121",
  origin: [129555.48,484462.97],
  groundHeight: 45.498,
  groundSamplePoints: [[6.426,3.773],[7.11,2.61],[5.742,4.937],[7.331,4.305]],
  groundNapM: 2.508,
  parts: [
  {
    vertices: [
      [-3.889,-5.416,-0.55],
      [-6.617,-0.757,-0.55],
      [3.894,5.417,-0.55],
      [6.631,0.764,-0.55],
      [-2.646,-4.686,-0.55],
      [-5.708,-0.224,-0.55],
      [1.394,3.948,-0.55],
      [4.289,-0.612,-0.55],
      [1.394,3.948,12.168],
      [1.394,3.948,9.111],
      [-5.708,-0.224,3.235],
      [-5.708,-0.224,12.01],
      [-2.646,-4.686,3.155],
      [-2.646,-4.686,12.004],
      [3.894,5.417,9.105],
      [6.631,0.764,9.118],
      [4.289,-0.612,9.123],
      [-6.617,-0.757,3.269],
      [-3.889,-5.416,3.201],
      [4.289,-0.612,12.159],
    ],
    faces: [
      [7,2,3],
      [0,5,4],
      [5,0,1],
      [2,7,6],
      [6,4,5],
      [4,6,7],
      [10,11,9],
      [6,5,10],
      [8,9,11],
      [9,6,10],
      [13,10,12],
      [10,13,11],
      [6,9,14],
      [14,2,6],
      [2,14,3],
      [15,3,14],
      [15,7,3],
      [7,15,16],
      [18,1,0],
      [1,18,17],
      [1,17,10],
      [10,5,1],
      [9,8,16],
      [19,16,8],
      [12,4,7],
      [16,19,13],
      [16,12,7],
      [12,16,13],
      [12,0,4],
      [0,12,18],
      [15,14,16],
      [9,16,14],
      [8,11,13],
      [13,19,8],
      [10,17,18],
      [18,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.63,0.762],[3.894,5.416]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.71,0.65],[6.72,8.43,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.07,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-664-amsterdam",
  name: "Wim Noordhoekkade 664",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02502/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
