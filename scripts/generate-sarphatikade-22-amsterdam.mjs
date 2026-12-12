// Sarphatikade 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171470",
  origin: [121959.38,485784.71],
  groundHeight: 44.286,
  groundSamplePoints: [[2.004,-6.73],[5.999,-5.527],[-1.991,-7.932],[2.307,-7.735]],
  groundNapM: 1.296,
  parts: [
  {
    vertices: [
      [-8.932,3.22,-0.55],
      [-8.996,3.46,-0.55],
      [6.356,7.672,-0.55],
      [9.605,-3.043,-0.55],
      [-3.026,-6.901,-0.55],
      [-6.375,-7.854,-0.55],
      [-9.353,3.099,-0.55],
      [-6.375,-7.854,6.273],
      [-3.026,-6.901,6.268],
      [-8.996,3.46,6.165],
      [-8.932,3.22,6.168],
      [6.356,7.672,6.147],
      [9.605,-3.043,6.249],
      [-9.353,3.099,6.168],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [0,5,6],
      [0,2,4],
      [5,0,4],
      [8,5,4],
      [5,8,7],
      [9,1,0],
      [0,10,9],
      [1,9,11],
      [11,2,1],
      [2,11,3],
      [12,3,11],
      [12,4,3],
      [4,12,8],
      [13,6,5],
      [5,7,13],
      [6,13,10],
      [10,0,6],
      [11,9,10],
      [8,12,11],
      [13,7,10],
      [8,11,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.375,-7.842],[9.605,-3.032]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.23,0.72],[4.31,5.57,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 6.21,
    sill: true,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "sarphatikade-22-amsterdam",
  name: "Sarphatikade 22",
  description: "De gevel aan de waterzijde is circa 16,69 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03922/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
