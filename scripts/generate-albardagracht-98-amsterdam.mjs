// Albardagracht 98 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240130",
  origin: [115214.92,488237.51],
  groundHeight: 42.24,
  groundSamplePoints: [[0.166,-5.093],[-1.255,-5.173],[1.587,-5.013],[0.225,-6.141]],
  groundNapM: -0.75,
  parts: [
  {
    vertices: [
      [-2.918,3.779,-0.55],
      [2.789,3.903,-0.55],
      [2.935,-3.58,-0.55],
      [2.297,-3.592,-0.55],
      [2.297,-3.804,-0.55],
      [-2.749,-3.9,-0.55],
      [-2.749,-3.9,12.321],
      [2.297,-3.804,12.278],
      [2.297,-3.592,12.286],
      [2.935,-3.58,12.281],
      [2.789,3.903,12.564],
      [-2.918,3.779,12.612],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,5,4],
      [5,7,6],
      [3,8,7],
      [7,4,3],
      [9,3,2],
      [3,9,8],
      [1,10,9],
      [9,2,1],
      [6,0,5],
      [0,6,11],
      [0,11,10],
      [10,1,0],
      [8,9,10],
      [6,7,8],
      [10,11,8],
      [6,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.752,-3.905],[2.932,-3.585]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.88,0.72],[4.07,5.92,0.65],[6.93,8.77,0.65],[9.78,11.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.27,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-98-amsterdam",
  name: "Albardagracht 98",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02155/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
