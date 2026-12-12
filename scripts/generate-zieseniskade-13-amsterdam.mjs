// Zieseniskade 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172191",
  origin: [120828.33,486131.06],
  groundHeight: 43.352,
  groundSamplePoints: [[3.435,4.197],[2.248,5.151],[4.621,3.243],[4.093,5.015]],
  groundNapM: 0.362,
  parts: [
  {
    vertices: [
      [0.215,5.047,-0.55],
      [4.96,1.231,-0.55],
      [-0.201,-5.026,-0.55],
      [-4.975,-1.318,-0.55],
      [1.105,4.332,-0.55],
      [0.756,-3.866,-0.55],
      [-2.183,-3.487,-0.55],
      [-4.035,-2.047,-0.55],
      [0.215,5.047,15.192],
      [-4.975,-1.318,15.016],
      [-4.035,-2.047,17.497],
      [0.756,-3.866,17.46],
      [4.96,1.231,17.52],
      [-0.201,-5.026,14.134],
      [-2.183,-3.487,17.473],
      [-2.183,-3.487,14.711],
      [0.155,-3.487,17.467],
      [1.105,4.332,17.571],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [7,3,0],
      [6,4,5],
      [4,6,7],
      [4,7,0],
      [9,0,3],
      [0,9,8],
      [9,3,7],
      [7,10,9],
      [1,12,11],
      [11,5,1],
      [5,11,13],
      [13,2,5],
      [14,15,16],
      [15,7,6],
      [15,14,10],
      [7,15,10],
      [13,6,2],
      [6,13,15],
      [4,17,12],
      [12,1,4],
      [0,8,4],
      [17,4,8],
      [10,14,16],
      [12,17,16],
      [16,11,12],
      [10,16,17],
      [13,16,15],
      [16,13,11],
      [17,8,9],
      [9,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.961,1.237],[0.216,5.053]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.86,0.72],[4.94,7.24,0.58],[8.14,10.43,0.58],[11.33,13.63,0.58],[14.53,16.83,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.47,
    sill: true,
    ledge: 4.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "zieseniskade-13-amsterdam",
  name: "Zieseniskade 13",
  description: "De gevel aan de waterzijde is circa 6,09 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01437/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
