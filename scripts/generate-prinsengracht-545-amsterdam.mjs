// Prinsengracht 545 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173549",
  origin: [120661.89,486865.59],
  groundHeight: 43.457,
  groundSamplePoints: [[-9.28,0.608],[-9.361,-0.7],[-9.2,1.916],[-10.329,0.672]],
  groundNapM: 0.467,
  parts: [
  {
    vertices: [
      [-7.772,3.125,-0.55],
      [8.191,2.019,-0.55],
      [7.876,-3.083,-0.55],
      [-8.082,-2.152,-0.55],
      [6.286,-2.991,-0.55],
      [6.673,2.125,-0.55],
      [-8.082,-2.152,16.125],
      [6.286,-2.991,13.265],
      [6.286,-2.991,15.841],
      [-7.772,3.125,16.152],
      [7.876,-3.083,12.685],
      [8.191,2.019,12.679],
      [6.673,2.125,13.233],
      [6.673,2.125,15.866],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [7,3,4],
      [7,8,6],
      [3,7,6],
      [6,0,3],
      [0,6,9],
      [10,4,2],
      [4,10,7],
      [1,11,2],
      [10,2,11],
      [5,12,11],
      [11,1,5],
      [12,13,7],
      [8,7,13],
      [0,9,12],
      [12,5,0],
      [13,12,9],
      [10,11,12],
      [12,7,10],
      [6,8,9],
      [13,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.772,3.14],[-8.094,-2.09]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.56,4.44,0.72],[5.21,7.93,0.58],[8.83,11.55,0.58],[12.45,15.17,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.09,
    sill: true,
    ledge: 4.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-545-amsterdam",
  name: "Prinsengracht 545",
  description: "De gevel aan de waterzijde is circa 5,24 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02257/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
