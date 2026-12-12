// Streefkerkstraat 88–108 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099523",
  origin: [127632.65,478579.64],
  groundHeight: 41.876,
  groundSamplePoints: [[0.689,9.234],[4.435,9.194],[-3.057,9.273],[0.7,10.284]],
  groundNapM: -1.114,
  parts: [
  {
    vertices: [
      [-6.816,7.952,-0.55],
      [8.167,7.941,-0.55],
      [8.154,-1.163,-0.55],
      [4.837,-1.159,-0.55],
      [4.835,-9.008,-0.55],
      [-6.818,-9.006,-0.55],
      [8.167,7.941,11.312],
      [-6.816,7.952,11.304],
      [-6.818,-9.006,11.282],
      [4.835,-9.008,11.288],
      [4.837,-1.159,11.298],
      [8.154,-1.163,11.3],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.167,7.805],[-6.817,7.963]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.63,0.72],[3.82,5.42,0.65],[6.43,8.02,0.65],[9.03,10.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.26,
    sill: false,
    ledge: 3.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "streefkerkstraat-88108-amsterdam",
  name: "Streefkerkstraat 88–108",
  description: "De gevel aan de waterzijde is circa 14,98 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_07-40-24_00521/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
