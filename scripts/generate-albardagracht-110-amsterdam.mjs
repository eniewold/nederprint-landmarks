// Albardagracht 110 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012112973",
  origin: [115157.39,488236.98],
  groundHeight: 42.634,
  groundSamplePoints: [[4.907,-2.106],[3.814,0.073]],
  groundNapM: -0.356,
  parts: [
  {
    vertices: [
      [2.553,-4.347,-0.55],
      [-2.36,-4.442,-0.55],
      [-2.543,4.351,-0.55],
      [2.383,4.449,-0.55],
      [2.51,-2.127,-0.55],
      [-2.407,-2.204,-0.55],
      [2.383,4.449,12.514],
      [-2.543,4.351,12.564],
      [-2.407,-2.204,9.757],
      [-2.407,-2.204,12.492],
      [0.065,-1.642,9.723],
      [0.065,-1.642,12.473],
      [-2.36,-4.442,9.666],
      [2.553,-4.347,9.558],
      [2.51,-2.127,9.648],
      [2.51,-2.127,12.442],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [2,7,6],
      [6,3,2],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [11,8,10],
      [8,11,9],
      [12,5,1],
      [5,12,8],
      [13,1,0],
      [1,13,12],
      [15,10,14],
      [10,15,11],
      [3,6,14],
      [14,4,3],
      [15,14,6],
      [4,14,13],
      [13,0,4],
      [7,9,11],
      [15,6,11],
      [7,11,6],
      [8,12,10],
      [14,10,13],
      [12,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.364,-4.447],[2.55,-4.351]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.04,0.65],[7.05,8.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.56,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-110-amsterdam",
  name: "Albardagracht 110",
  description: "De gevel aan de waterzijde is circa 4,91 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02143/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
