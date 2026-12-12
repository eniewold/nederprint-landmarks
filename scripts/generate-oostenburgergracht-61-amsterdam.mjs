// Oostenburgergracht 61 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170529",
  origin: [123376.65,486850.52],
  groundHeight: 44.919,
  groundSamplePoints: [[-3.509,-6.431],[-2.613,-6.95],[-4.405,-5.912],[-4.035,-7.34]],
  groundNapM: 1.929,
  parts: [
  {
    vertices: [
      [-1.082,-6.165,-0.55],
      [-4.629,-4.227,-0.55],
      [1.209,5.996,-0.55],
      [1.11,6.053,-0.55],
      [1.76,7.191,-0.55],
      [3.844,6.001,-0.55],
      [2.245,3.205,-0.55],
      [3.86,2.283,-0.55],
      [-1.043,-6.303,-0.55],
      [-1.134,-6.253,-0.55],
      [2.245,3.205,12.393],
      [3.844,6.001,12.332],
      [3.86,2.283,12.301],
      [1.76,7.191,12.45],
      [1.11,6.053,12.475],
      [-4.629,-4.227,12.693],
      [-1.082,-6.165,12.492],
      [-1.134,-6.253,12.494],
      [-1.043,-6.303,12.489],
      [1.209,5.996,12.47],
    ],
    faces: [
      [6,1,2],
      [2,3,4],
      [2,5,6],
      [0,7,8],
      [8,9,0],
      [5,2,4],
      [7,0,6],
      [1,6,0],
      [5,11,6],
      [10,6,11],
      [6,10,12],
      [12,7,6],
      [13,4,3],
      [3,14,13],
      [16,1,0],
      [1,16,15],
      [4,13,11],
      [11,5,4],
      [16,0,9],
      [9,17,16],
      [18,9,8],
      [9,18,17],
      [7,12,8],
      [18,8,12],
      [19,3,2],
      [3,19,14],
      [19,2,1],
      [1,15,19],
      [13,14,19],
      [10,11,19],
      [18,12,16],
      [16,17,18],
      [19,15,10],
      [13,19,11],
      [10,16,12],
      [16,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.625,-4.225],[-1.04,-6.301]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.94,0.72],[4.13,6.03,0.65],[7.04,8.94,0.65],[9.95,11.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.49,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgergracht-61-amsterdam",
  name: "Oostenburgergracht 61",
  description: "De gevel aan de waterzijde is circa 4,14 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01513/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
