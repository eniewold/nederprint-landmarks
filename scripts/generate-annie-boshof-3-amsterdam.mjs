// Annie Boshof 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252081",
  origin: [129378.28,484581.93],
  groundHeight: 44.699,
  groundSamplePoints: [[-5.922,5.197],[-6.807,4.189],[-5.038,6.205],[-6.712,5.89]],
  groundNapM: 1.709,
  parts: [
  {
    vertices: [
      [-6.675,2.291,-0.55],
      [-3.138,6.324,-0.55],
      [6.671,-2.295,-0.55],
      [3.132,-6.323,-0.55],
      [-2.471,-1.402,-0.55],
      [1.036,2.656,-0.55],
      [-6.675,2.291,6.709],
      [-2.471,-1.402,6.759],
      [1.036,2.656,9.71],
      [1.036,2.656,6.738],
      [-2.471,-1.402,9.677],
      [-3.138,6.324,6.689],
      [3.132,-6.323,9.777],
      [6.671,-2.295,9.81],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [10,9,7],
      [9,10,8],
      [11,1,0],
      [0,6,11],
      [1,11,5],
      [9,5,11],
      [7,4,3],
      [7,12,10],
      [12,7,3],
      [2,13,12],
      [12,3,2],
      [9,8,13],
      [2,5,9],
      [9,13,2],
      [6,7,9],
      [9,11,6],
      [10,12,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.139,6.323],[-6.676,2.291]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.66,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "annie-boshof-3-amsterdam",
  name: "Annie Boshof 3",
  description: "De gevel aan de waterzijde is circa 5,36 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02845/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
