// Vierwindenstraat 117–137 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012186091",
  origin: [120918.54,488969.93],
  groundHeight: 43.945,
  groundSamplePoints: [[-0.701,9.115],[-5.475,8.666],[4.073,9.563],[-0.8,10.16]],
  groundNapM: 0.955,
  parts: [
  {
    vertices: [
      [-4.843,-8.246,-0.55],
      [-9.157,-8.517,-0.55],
      [-10.123,6.876,-0.55],
      [-6.318,7.194,-0.55],
      [8.974,8.672,-0.55],
      [10.241,-6.812,-0.55],
      [-9.157,-8.517,13.118],
      [-4.843,-8.246,13.118],
      [-10.123,6.876,13.136],
      [-6.318,7.194,13.137],
      [10.241,-6.812,13.121],
      [8.974,8.672,13.14],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [0,3,5],
      [6,1,0],
      [0,7,6],
      [6,2,1],
      [2,6,8],
      [2,8,3],
      [9,3,8],
      [7,0,5],
      [5,10,7],
      [3,9,4],
      [11,4,9],
      [4,11,10],
      [10,5,4],
      [6,7,9],
      [9,8,6],
      [10,11,9],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.973,8.668],[-10.123,6.873]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.09,0.72],[4.28,6.33,0.65],[7.34,9.39,0.65],[10.4,12.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.1,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "vierwindenstraat-117137-amsterdam",
  name: "Vierwindenstraat 117–137",
  description: "De gevel aan de waterzijde is circa 19,18 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00454/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
