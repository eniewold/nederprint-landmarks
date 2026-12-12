// Kattenburgerstraat 324–410 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181495",
  origin: [123295.81,487497.72],
  groundHeight: 44.657,
  groundSamplePoints: [[6.871,26.2],[9.551,25.497],[4.191,26.902],[7.137,27.216]],
  groundNapM: 1.667,
  parts: [
  {
    vertices: [
      [-7.71,-24.561,-0.55],
      [-11.892,-23.519,-0.55],
      [1.17,26.309,-0.55],
      [11.436,23.617,-0.55],
      [11.405,23.501,-0.55],
      [11.857,23.374,-0.55],
      [-1.159,-26.282,-0.55],
      [11.436,23.617,16.099],
      [1.17,26.309,16.123],
      [-11.892,-23.519,16.14],
      [-7.71,-24.561,16.13],
      [11.857,23.374,16.098],
      [11.405,23.501,16.099],
      [-1.159,-26.282,16.115],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [4,0,2],
      [0,4,6],
      [2,8,7],
      [7,3,2],
      [10,1,0],
      [1,10,9],
      [8,2,1],
      [1,9,8],
      [4,12,11],
      [11,5,4],
      [5,11,6],
      [13,6,11],
      [13,0,6],
      [0,13,10],
      [7,12,3],
      [4,3,12],
      [13,11,12],
      [8,9,10],
      [12,7,8],
      [10,13,12],
      [12,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.889,23.489],[1.169,26.299]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.05,0.72],[4.24,6.28,0.65],[7.29,9.33,0.65],[10.34,12.37,0.65],[13.38,15.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.06,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "kattenburgerstraat-324410-amsterdam",
  name: "Kattenburgerstraat 324–410",
  description: "De gevel aan de waterzijde is circa 11,08 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01753/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
