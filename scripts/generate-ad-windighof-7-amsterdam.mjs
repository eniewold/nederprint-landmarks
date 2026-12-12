// Ad Windighof 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247945",
  origin: [128596.51,485536.43],
  groundHeight: 43.855,
  groundSamplePoints: [[-6.018,-6.655],[-7.261,-5.562],[-4.775,-7.747]],
  groundNapM: 0.865,
  parts: [
  {
    vertices: [
      [5.061,0.966,-0.55],
      [-2.642,-7.829,-0.55],
      [-7.613,-3.459,-0.55],
      [2.179,7.698,-0.55],
      [8.004,2.594,-0.55],
      [5.923,0.231,-0.55],
      [6.938,3.528,-0.55],
      [0.886,-3.801,-0.55],
      [2.179,7.698,9.987],
      [-7.613,-3.459,9.988],
      [-2.642,-7.829,9.99],
      [0.886,-3.801,6.269],
      [0.886,-3.801,9.99],
      [5.061,0.966,6.309],
      [0.643,-3.623,6.281],
      [0.643,-3.623,9.99],
      [5.923,0.231,6.264],
      [8.004,2.594,6.284],
      [6.938,3.528,6.34],
      [6.938,3.528,9.989],
    ],
    faces: [
      [0,4,5],
      [2,7,1],
      [7,2,3],
      [4,0,6],
      [7,3,0],
      [6,0,3],
      [8,3,2],
      [2,9,8],
      [11,12,10],
      [1,7,11],
      [11,10,1],
      [9,2,1],
      [1,10,9],
      [0,13,11],
      [11,7,0],
      [14,15,12],
      [12,11,14],
      [16,0,5],
      [0,16,13],
      [4,17,16],
      [16,5,4],
      [6,18,17],
      [17,4,6],
      [3,8,18],
      [18,6,3],
      [19,18,8],
      [18,19,15],
      [15,14,18],
      [10,12,15],
      [8,9,15],
      [15,19,8],
      [10,15,9],
      [16,17,13],
      [14,11,13],
      [18,13,17],
      [18,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.613,-3.456],[-2.641,-7.826]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.1,0.72],[4.29,6.3,0.65],[7.31,9.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.95,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-7-amsterdam",
  name: "Ad Windighof 7",
  description: "De gevel aan de waterzijde is circa 6,62 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000586/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
