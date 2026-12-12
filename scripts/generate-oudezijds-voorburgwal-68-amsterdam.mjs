// Oudezijds Voorburgwal 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178274",
  origin: [121745.19,487523.67],
  groundHeight: 43.742,
  groundSamplePoints: [[3.61,-1.84],[4.293,-0.587],[2.927,-3.094],[4.532,-2.343]],
  groundNapM: 0.752,
  parts: [
  {
    vertices: [
      [-1.184,3.753,-0.55],
      [3.812,1.356,-0.55],
      [1.059,-3.698,-0.55],
      [-3.701,-1.488,-0.55],
      [1.211,-3.419,-0.55],
      [-3.016,-0.061,-0.55],
      [2.719,1.881,-0.55],
      [-1.184,3.753,9.461],
      [-3.016,-0.061,9.577],
      [-3.701,-1.488,6.946],
      [3.812,1.356,7.495],
      [2.719,1.881,9.52],
      [1.059,-3.698,6.976],
      [1.211,-3.419,7.502],
      [0.669,-1.752,9.63],
    ],
    faces: [
      [3,4,2],
      [4,3,5],
      [5,0,6],
      [4,6,1],
      [4,5,6],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [6,11,10],
      [10,1,6],
      [9,3,2],
      [2,12,9],
      [0,7,6],
      [11,6,7],
      [4,13,12],
      [12,2,4],
      [1,10,4],
      [13,4,10],
      [7,8,14],
      [14,11,7],
      [13,14,8],
      [8,9,12],
      [12,13,8],
      [11,14,10],
      [13,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.059,-3.701],[3.79,1.312]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.46,0.72],[5.54,7.69,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.33,
    sill: true,
    ledge: 4.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-68-amsterdam",
  name: "Oudezijds Voorburgwal 68",
  description: "De gevel aan de waterzijde is circa 5,71 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02046/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
