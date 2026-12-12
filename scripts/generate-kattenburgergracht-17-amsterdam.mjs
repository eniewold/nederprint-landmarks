// Kattenburgergracht 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181059",
  origin: [122982.08,487076.69],
  groundHeight: 44.927,
  groundSamplePoints: [[-4.168,-7.394],[-5.658,-6.579],[-2.679,-8.209],[-4.672,-8.316]],
  groundNapM: 1.937,
  parts: [
  {
    vertices: [
      [0.735,7.901,-0.55],
      [6.424,4.716,-0.55],
      [-0.466,-7.724,-0.55],
      [-0.539,-7.83,-0.55],
      [-6.499,-4.569,-0.55],
      [0.169,6.888,-0.55],
      [-0.539,-7.83,14.746],
      [-0.466,-7.724,14.746],
      [-6.499,-4.569,14.72],
      [6.424,4.716,14.788],
      [0.735,7.901,14.764],
      [0.169,6.888,14.76],
    ],
    faces: [
      [5,1,2],
      [2,3,4],
      [1,5,0],
      [2,4,5],
      [2,7,6],
      [6,3,2],
      [8,4,3],
      [3,6,8],
      [0,10,1],
      [9,1,10],
      [11,0,5],
      [0,11,10],
      [1,9,7],
      [7,2,1],
      [8,5,4],
      [5,8,11],
      [9,10,11],
      [6,7,8],
      [11,8,7],
      [9,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.5,-4.58],[-0.541,-7.84]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.73,0.65],[6.74,8.5,0.65],[9.51,11.27,0.65],[12.28,14.05,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.69,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "kattenburgergracht-17-amsterdam",
  name: "Kattenburgergracht 17",
  description: "De gevel aan de waterzijde is circa 6,79 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01604/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
