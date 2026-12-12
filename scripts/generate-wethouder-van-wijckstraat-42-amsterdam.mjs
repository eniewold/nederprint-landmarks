// Wethouder Van Wijckstraat 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012080208",
  origin: [128071.16,478619.4],
  groundHeight: 42.095,
  groundSamplePoints: [[0.847,-6.45],[1.705,-6.448],[-0.011,-6.451],[0.849,-7.5]],
  groundNapM: -0.895,
  parts: [
  {
    vertices: [
      [2.594,4.883,-0.55],
      [2.562,-5.107,-0.55],
      [-0.872,-5.115,-0.55],
      [-0.872,-4.515,-0.55],
      [-2.659,-4.517,-0.55],
      [-2.647,4.9,-0.55],
      [2.562,-5.107,8.246],
      [2.594,4.883,8.224],
      [-2.659,-4.517,8.241],
      [-0.872,-4.515,8.242],
      [-2.647,4.9,8.22],
      [-0.872,-5.115,8.243],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,4,3],
      [3,9,8],
      [10,5,4],
      [4,8,10],
      [5,10,0],
      [7,0,10],
      [9,3,2],
      [2,11,9],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.659,-4.506],[2.561,-5.096]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.52,0.72],[3.71,5.13,0.65],[6.14,7.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.2,
    sill: false,
    ledge: 3.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-42-amsterdam",
  name: "Wethouder Van Wijckstraat 42",
  description: "De gevel aan de waterzijde is circa 5,25 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00341/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
