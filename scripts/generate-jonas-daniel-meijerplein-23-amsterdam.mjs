// Jonas Daniël Meijerplein 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181877",
  origin: [122223.76,486699.06],
  groundHeight: 43.741,
  groundSamplePoints: [[-5.551,-9.668],[-4.557,-10.225],[-6.544,-9.111],[-6.064,-10.584]],
  groundNapM: 0.751,
  parts: [
  {
    vertices: [
      [2.916,9.649,-0.55],
      [6.865,7.376,-0.55],
      [-2.902,-9.59,-0.55],
      [-6.876,-7.364,-0.55],
      [2.446,-0.3,-0.55],
      [-1.224,2.458,-0.55],
      [6.865,7.376,4.639],
      [2.916,9.649,4.98],
      [-1.224,2.458,5.151],
      [-1.224,2.458,13.208],
      [-6.876,-7.364,13.241],
      [-2.902,-9.59,13.226],
      [2.446,-0.3,4.821],
      [2.446,-0.3,13.195],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [8,5,3],
      [8,10,9],
      [10,8,3],
      [11,3,2],
      [3,11,10],
      [12,13,11],
      [2,4,12],
      [12,11,2],
      [8,9,13],
      [13,12,8],
      [1,6,4],
      [12,4,6],
      [10,11,13],
      [13,9,10],
      [7,8,6],
      [12,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.878,-7.377],[-2.904,-9.604]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.59,0.72],[4.67,6.69,0.58],[7.59,9.62,0.58],[10.52,12.55,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.19,
    sill: true,
    ledge: 4.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "jonas-daniel-meijerplein-23-amsterdam",
  name: "Jonas Daniël Meijerplein 23",
  description: "De gevel aan de waterzijde is circa 4,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track21_Sphere_00001/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
