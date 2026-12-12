// Binnen Bantammerstraat 28 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183030",
  origin: [122010.29,487400.85],
  groundHeight: 44.752,
  groundSamplePoints: [[3.59,4.458],[6.095,2.75],[1.085,6.166],[4.181,5.326]],
  groundNapM: 1.762,
  parts: [
  {
    vertices: [
      [6.786,0.122,-0.55],
      [7.517,-0.416,-0.55],
      [1.252,-7.171,-0.55],
      [-7.542,0.984,-0.55],
      [-2.181,6.762,-0.55],
      [-2.111,6.732,-0.55],
      [7.024,0.487,-0.55],
      [-4.013,-2.288,-0.55],
      [1.968,3.944,-0.55],
      [-2.181,6.762,12.413],
      [-7.542,0.984,12.412],
      [-2.111,6.732,12.413],
      [1.968,3.944,15.092],
      [1.968,3.944,12.393],
      [-4.013,-2.288,12.393],
      [-4.013,-2.288,15.126],
      [1.252,-7.171,15.14],
      [7.024,0.487,15.101],
      [7.517,-0.416,15.104],
      [6.786,0.122,15.102],
    ],
    faces: [
      [5,3,4],
      [7,5,8],
      [8,6,0],
      [0,1,2],
      [3,5,7],
      [7,8,0],
      [7,0,2],
      [10,4,3],
      [4,10,9],
      [4,9,11],
      [11,5,4],
      [12,13,14],
      [14,15,12],
      [5,11,13],
      [13,8,5],
      [14,3,7],
      [3,14,10],
      [14,7,2],
      [14,16,15],
      [16,14,2],
      [13,12,17],
      [6,8,13],
      [13,17,6],
      [1,18,2],
      [16,2,18],
      [6,17,0],
      [19,0,17],
      [0,19,1],
      [18,1,19],
      [11,9,10],
      [14,13,11],
      [11,10,14],
      [15,16,19],
      [17,12,19],
      [18,19,16],
      [15,19,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.839,-0.073],[-2.181,6.759]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.91,0.72],[4.1,5.97,0.65],[6.98,8.85,0.65],[9.86,11.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.37,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-28-amsterdam",
  name: "Binnen Bantammerstraat 28",
  description: "De gevel aan de waterzijde is circa 12,13 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00633/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
