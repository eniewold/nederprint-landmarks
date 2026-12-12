// Ad Windighof 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246589",
  origin: [128560.26,485567.83],
  groundHeight: 44.43,
  groundSamplePoints: [[-5.875,-6.687],[-4.636,-7.777],[-7.115,-5.598],[-6.569,-7.476]],
  groundNapM: 1.44,
  parts: [
  {
    vertices: [
      [7.385,3.564,-0.55],
      [7.036,3.176,-0.55],
      [7.115,3.093,-0.55],
      [-2.505,-7.856,-0.55],
      [-7.462,-3.497,-0.55],
      [2.504,7.839,-0.55],
      [1.177,-3.666,-0.55],
      [-3.833,0.63,-0.55],
      [7.385,3.564,9.67],
      [2.504,7.839,9.675],
      [-2.505,-7.856,6.701],
      [1.177,-3.666,6.764],
      [-3.833,0.63,9.606],
      [-3.833,0.63,6.615],
      [1.177,-3.666,9.601],
      [-7.462,-3.497,6.553],
      [7.115,3.093,9.666],
      [7.036,3.176,9.666],
    ],
    faces: [
      [1,2,6],
      [7,3,4],
      [1,5,0],
      [3,7,6],
      [5,1,7],
      [6,7,1],
      [5,9,8],
      [8,0,5],
      [6,11,10],
      [10,3,6],
      [12,13,11],
      [11,14,12],
      [15,7,4],
      [7,15,13],
      [15,4,3],
      [3,10,15],
      [13,5,7],
      [13,12,9],
      [5,13,9],
      [2,16,11],
      [11,6,2],
      [14,11,16],
      [1,17,16],
      [16,2,1],
      [0,8,17],
      [17,1,0],
      [11,13,10],
      [15,10,13],
      [14,16,17],
      [9,12,17],
      [17,8,9],
      [14,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.463,-3.494],[-2.505,-7.853]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.0,0.72],[4.19,5.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.54,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-3-amsterdam",
  name: "Ad Windighof 3",
  description: "De gevel aan de waterzijde is circa 6,6 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000582/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
