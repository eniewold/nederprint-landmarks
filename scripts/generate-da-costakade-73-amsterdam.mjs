// Da Costakade 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157742",
  origin: [119938.97,487098.88],
  groundHeight: 43.957,
  groundSamplePoints: [[-7.922,1.17],[-7.825,2.664],[-8.02,-0.324],[-8.97,1.238]],
  groundNapM: 0.967,
  parts: [
  {
    vertices: [
      [6.011,-4.068,-0.55],
      [-6.769,-1.907,-0.55],
      [-6.38,4.068,-0.55],
      [7.129,1.769,-0.55],
      [5.54,2.04,-0.55],
      [4.866,-3.874,-0.55],
      [5.54,2.04,16.391],
      [5.54,2.04,13.689],
      [-6.38,4.068,16.171],
      [7.129,1.769,13.413],
      [-6.769,-1.907,16.165],
      [4.866,-3.874,13.291],
      [4.866,-3.874,16.38],
      [6.011,-4.068,13.092],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,8,7],
      [7,4,2],
      [6,7,8],
      [4,7,9],
      [9,3,4],
      [11,1,5],
      [11,12,10],
      [1,11,10],
      [7,6,12],
      [12,11,7],
      [3,9,13],
      [13,0,3],
      [10,2,1],
      [2,10,8],
      [13,5,0],
      [5,13,11],
      [12,6,10],
      [8,10,6],
      [9,7,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.38,4.07],[-6.77,-1.906]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.28,3.6,0.72],[4.76,7.57,0.65],[8.58,11.39,0.65],[12.4,15.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.14,
    sill: false,
    ledge: 4.37,
    top: {"center":2.99,"width":4.91,"peak":18.53,"eave":15.99,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-73-amsterdam",
  name: "Da Costakade 73",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00710/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
