// Wim Noordhoekkade 630 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246595",
  origin: [129507.82,484545.31],
  groundHeight: 45.545,
  groundSamplePoints: [[5.911,3.466],[5.229,4.63],[6.593,2.302],[6.817,3.997]],
  groundNapM: 2.555,
  parts: [
  {
    vertices: [
      [3.382,5.111,-0.55],
      [6.111,0.458,-0.55],
      [-3.38,-5.115,-0.55],
      [-6.116,-0.464,-0.55],
      [0.865,3.634,-0.55],
      [3.924,-0.827,-0.55],
      [3.382,5.111,9.118],
      [0.865,3.634,9.155],
      [3.446,-0.276,12.008],
      [3.446,-0.276,9.178],
      [0.865,3.634,9.376],
      [3.924,-0.827,9.18],
      [6.111,0.458,9.148],
      [3.924,-0.827,9.372],
      [-6.116,-0.464,6.429],
      [-3.38,-5.115,9.086],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [4,7,6],
      [6,0,4],
      [7,10,9],
      [8,9,10],
      [12,5,1],
      [5,12,11],
      [9,8,11],
      [13,11,8],
      [0,6,1],
      [12,1,6],
      [14,3,2],
      [2,15,14],
      [11,2,5],
      [11,13,15],
      [2,11,15],
      [3,14,7],
      [7,4,3],
      [10,7,14],
      [9,11,12],
      [6,7,9],
      [9,12,6],
      [15,13,8],
      [10,14,8],
      [15,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.111,0.456],[3.382,5.111]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.1,0.72],[3.81,5.53,0.65],[7.01,8.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.09,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-630-amsterdam",
  name: "Wim Noordhoekkade 630",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02521/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
