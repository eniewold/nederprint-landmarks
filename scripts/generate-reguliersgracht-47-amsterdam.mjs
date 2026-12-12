// Reguliersgracht 47 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178586",
  origin: [121565.8,486232.15],
  groundHeight: 43.967,
  groundSamplePoints: [[-8.856,-0.155],[-8.905,0.63],[-8.808,-0.94],[-9.904,-0.22]],
  groundNapM: 0.977,
  parts: [
  {
    vertices: [
      [7.082,1.699,-0.55],
      [7.83,-0.792,-0.55],
      [7.311,-1.48,-0.55],
      [-7.413,-1.63,-0.55],
      [-7.607,1.512,-0.55],
      [3.961,1.622,-0.55],
      [6.352,-1.489,-0.55],
      [6.099,1.675,-0.55],
      [7.082,1.699,9.51],
      [6.099,1.675,9.566],
      [-7.413,-1.63,12.299],
      [6.352,-1.489,9.8],
      [6.352,-1.489,12.534],
      [-7.607,1.512,12.302],
      [3.961,1.622,12.5],
      [7.311,-1.48,9.747],
      [7.83,-0.792,9.664],
      [6.099,1.675,12.536],
    ],
    faces: [
      [5,3,4],
      [1,7,0],
      [6,1,2],
      [3,5,6],
      [1,6,7],
      [7,6,5],
      [7,9,8],
      [8,0,7],
      [11,3,6],
      [11,12,10],
      [3,11,10],
      [10,4,3],
      [4,10,13],
      [4,13,5],
      [14,5,13],
      [1,16,2],
      [15,2,16],
      [9,17,11],
      [12,11,17],
      [0,8,1],
      [16,1,8],
      [5,14,9],
      [9,7,5],
      [17,9,14],
      [15,6,2],
      [6,15,11],
      [10,12,14],
      [14,13,10],
      [17,14,12],
      [8,9,16],
      [15,16,11],
      [11,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.606,1.499],[-7.412,-1.642]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.26,4.18,0.72],[5.25,7.85,0.58],[8.75,11.35,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.27,
    sill: true,
    ledge: 4.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-47-amsterdam",
  name: "Reguliersgracht 47",
  description: "De gevel aan de waterzijde is circa 3,15 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02026/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
