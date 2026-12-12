// Scheepsbouwweg 159 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249176",
  origin: [121819.85,491148.45],
  groundHeight: 44.229,
  groundSamplePoints: [[7.512,-2.081],[7.812,-0.996],[7.211,-3.165],[6.5,-1.801]],
  groundNapM: 1.239,
  parts: [
  {
    vertices: [
      [4.598,-3.594,-0.55],
      [-5.81,-0.703,-0.55],
      [-4.607,3.63,-0.55],
      [5.8,0.745,-0.55],
      [-3.026,3.192,-0.55],
      [-2.801,-1.539,-0.55],
      [5.8,0.745,6.976],
      [-3.026,3.192,3.56],
      [-3.026,3.192,6.843],
      [-2.425,-0.238,3.534],
      [-2.425,-0.238,6.885],
      [-5.81,-0.703,3.588],
      [-2.801,-1.539,3.534],
      [-2.801,-1.539,6.894],
      [4.598,-3.594,7.006],
      [-4.607,3.63,3.589],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [8,7,9],
      [9,10,8],
      [12,1,5],
      [1,12,11],
      [10,9,12],
      [12,13,10],
      [3,6,0],
      [14,0,6],
      [11,2,1],
      [2,11,15],
      [2,15,7],
      [7,4,2],
      [12,5,0],
      [12,14,13],
      [14,12,0],
      [12,9,11],
      [15,11,7],
      [9,7,11],
      [6,8,10],
      [13,14,10],
      [6,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.598,-3.609],[5.8,0.729]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.94,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-159-amsterdam",
  name: "Scheepsbouwweg 159",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00390/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
