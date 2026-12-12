// Ruysdaelkade 183 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160618",
  origin: [120918.47,485068.43],
  groundHeight: 43.945,
  groundSamplePoints: [[-6.708,-1.033],[-6.656,0.325],[-6.759,-2.391],[-7.757,-0.993]],
  groundNapM: 0.955,
  parts: [
  {
    vertices: [
      [-5.256,1.617,-0.55],
      [4.9,3.709,-0.55],
      [5.908,-1.338,-0.55],
      [-5.462,-3.815,-0.55],
      [-1.521,-2.956,-0.55],
      [1.794,-2.234,-0.55],
      [4.9,3.709,16.148],
      [-5.256,1.617,15.848],
      [1.32,0.127,18.279],
      [1.32,0.127,16.023],
      [-0.357,-0.122,15.974],
      [-0.357,-0.122,18.292],
      [5.908,-1.338,16.142],
      [-5.462,-3.815,15.805],
      [1.794,-2.234,16.02],
      [-1.521,-2.956,18.248],
      [-1.521,-2.956,15.921],
      [1.794,-2.234,18.226],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [1,5,0],
      [0,7,1],
      [6,1,7],
      [10,11,9],
      [8,9,11],
      [1,6,12],
      [12,2,1],
      [13,0,3],
      [0,13,7],
      [14,5,2],
      [2,12,14],
      [16,4,5],
      [14,17,15],
      [14,16,5],
      [16,14,15],
      [9,8,17],
      [17,14,9],
      [13,3,4],
      [4,16,13],
      [15,10,16],
      [10,15,11],
      [7,13,16],
      [14,12,9],
      [7,16,10],
      [6,9,12],
      [7,10,6],
      [9,6,10],
      [17,8,11],
      [11,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.256,1.632],[-5.461,-3.8]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.38,3.28,0.72],[4.24,6.22,0.58],[7.18,9.16,0.58],[10.34,12.32,0.58],[13.44,15.43,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.79,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-183-amsterdam",
  name: "Ruysdaelkade 183",
  description: "De gevel aan de waterzijde is circa 5,44 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00866/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
