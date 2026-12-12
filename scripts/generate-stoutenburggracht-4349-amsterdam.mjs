// Stoutenburggracht 43–49 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120941",
  origin: [127581.24,478575.02],
  groundHeight: 41.938,
  groundSamplePoints: [[-0.163,7.215],[3.952,7.213],[-4.279,7.218],[-0.163,8.265]],
  groundNapM: -1.052,
  parts: [
  {
    vertices: [
      [-8.399,-5.855,-0.55],
      [-8.394,5.871,-0.55],
      [8.068,5.862,-0.55],
      [8.073,5.27,-0.55],
      [8.412,5.271,-0.55],
      [8.403,-5.863,-0.55],
      [-8.394,5.871,11.227],
      [-8.399,-5.855,11.223],
      [8.403,-5.863,11.231],
      [8.412,5.271,11.235],
      [8.073,5.27,11.235],
      [8.068,5.862,11.235],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [4,9,8],
      [8,5,4],
      [3,10,9],
      [9,4,3],
      [2,11,10],
      [10,3,2],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.412,5.271],[-8.395,5.87]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.61,0.72],[3.8,5.38,0.65],[6.39,7.96,0.65],[8.97,10.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.19,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "stoutenburggracht-4349-amsterdam",
  name: "Stoutenburggracht 43–49",
  description: "De gevel aan de waterzijde is circa 16,82 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_07-40-24_00510/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
