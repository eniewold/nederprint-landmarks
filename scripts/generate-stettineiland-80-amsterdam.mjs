// Stettineiland 80 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249552",
  origin: [120502.24,489744.86],
  groundHeight: 43.33,
  groundSamplePoints: [[-1.493,-4.996],[-2.528,-2.122]],
  groundNapM: 0.34,
  parts: [
  {
    vertices: [
      [-5.175,3.15,-0.55],
      [-2.186,5.655,-0.55],
      [5.177,-3.152,-0.55],
      [2.189,-5.655,-0.55],
      [-3.536,1.191,-0.55],
      [-0.629,3.793,-0.55],
      [2.588,-0.055,-0.55],
      [-0.405,-2.554,-0.55],
      [2.588,-0.055,14.237],
      [-0.629,3.793,7.291],
      [-0.629,3.793,9.749],
      [-3.536,1.191,7.34],
      [-3.536,1.191,9.853],
      [-5.175,3.15,7.439],
      [-2.186,5.655,7.385],
      [-0.405,-2.554,14.221],
      [2.189,-5.655,10.571],
      [5.177,-3.152,10.591],
    ],
    faces: [
      [7,6,2],
      [2,3,7],
      [5,0,1],
      [4,6,7],
      [0,5,4],
      [6,4,5],
      [9,10,8],
      [6,5,9],
      [9,8,6],
      [11,12,10],
      [10,9,11],
      [11,0,4],
      [0,11,13],
      [0,13,14],
      [14,1,0],
      [1,14,9],
      [9,5,1],
      [16,7,3],
      [7,16,15],
      [11,4,7],
      [11,15,12],
      [15,11,7],
      [16,3,2],
      [2,17,16],
      [6,8,17],
      [17,2,6],
      [13,11,9],
      [9,14,13],
      [10,12,8],
      [15,8,12],
      [15,16,17],
      [17,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.189,-5.658],[5.178,-3.155]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.57,0.72],[3.76,5.29,0.65],[6.3,7.83,0.65],[8.84,10.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.01,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-80-amsterdam",
  name: "Stettineiland 80",
  description: "De gevel aan de waterzijde is circa 3,9 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00970/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
