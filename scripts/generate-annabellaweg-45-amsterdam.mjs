// Annabellaweg 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240719",
  origin: [121882.26,491108.97],
  groundHeight: 44.679,
  groundSamplePoints: [[-5.8,1.603],[-5.408,3.05],[-6.193,0.156],[-6.814,1.878]],
  groundNapM: 1.689,
  parts: [
  {
    vertices: [
      [3.703,-4.132,-0.55],
      [-5.282,-1.63,-0.55],
      [-3.711,4.159,-0.55],
      [5.304,1.646,-0.55],
      [0.783,2.906,-0.55],
      [-0.799,-2.878,-0.55],
      [5.304,1.646,7.138],
      [0.783,2.906,9.828],
      [-5.282,-1.63,7.019],
      [-0.799,-2.878,9.85],
      [3.703,-4.132,7.17],
      [-3.711,4.159,6.99],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.712,4.143],[-5.283,-1.645]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.36,0.72],[4.55,6.64,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.28,
    sill: false,
    ledge: 3.88,
  },
];

await canalBuilding(survey, facades, {
  slug: "annabellaweg-45-amsterdam",
  name: "Annabellaweg 45",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01412/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
