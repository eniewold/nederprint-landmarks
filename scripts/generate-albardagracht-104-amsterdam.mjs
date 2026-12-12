// Albardagracht 104 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122350",
  origin: [115172.17,488237.27],
  groundHeight: 42.601,
  groundSamplePoints: [[-3.77,-2.276],[-4.82,-2.297]],
  groundNapM: -0.389,
  parts: [
  {
    vertices: [
      [-2.546,4.354,-0.55],
      [2.381,4.453,-0.55],
      [2.552,-4.35,-0.55],
      [-2.374,-4.445,-0.55],
      [-2.427,-1.753,-0.55],
      [2.504,-1.923,-0.55],
      [-2.546,4.354,12.537],
      [-2.427,-1.753,9.686],
      [-2.427,-1.753,12.51],
      [1.804,-1.637,9.717],
      [1.804,-1.637,12.55],
      [2.381,4.453,12.584],
      [-2.374,-4.445,9.602],
      [2.552,-4.35,9.637],
      [2.504,-1.923,9.713],
      [2.504,-1.923,12.555],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [0,6,1],
      [11,1,6],
      [12,4,3],
      [4,12,7],
      [12,3,2],
      [2,13,12],
      [10,9,14],
      [14,15,10],
      [1,11,14],
      [14,5,1],
      [15,14,11],
      [5,14,13],
      [13,2,5],
      [6,8,10],
      [15,11,10],
      [6,10,11],
      [7,12,9],
      [14,9,13],
      [12,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.378,-4.45],[2.548,-4.354]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.05,0.65],[7.06,8.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.59,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-104-amsterdam",
  name: "Albardagracht 104",
  description: "De gevel aan de waterzijde is circa 4,93 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02146/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
