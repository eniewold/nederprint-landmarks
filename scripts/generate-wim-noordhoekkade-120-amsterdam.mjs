// Wim Noordhoekkade 120 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241937",
  origin: [129419.71,484697.79],
  groundHeight: 45.284,
  groundSamplePoints: [[4.196,4.055],[3.601,5.068],[4.791,3.041],[5.101,4.586]],
  groundNapM: 2.294,
  parts: [
  {
    vertices: [
      [-1.285,-4.933,-0.55],
      [-4.64,-1.992,-0.55],
      [1.843,5.399,-0.55],
      [4.221,1.345,-0.55],
      [-0.103,-3.586,-0.55],
      [-3.952,-1.206,-0.55],
      [-2.353,-1.241,12.884],
      [-2.353,-1.241,9.707],
      [-0.103,-3.586,9.753],
      [-0.103,-3.586,12.886],
      [-1.285,-4.933,9.707],
      [-3.952,-1.206,9.66],
      [-4.64,-1.992,9.633],
      [1.843,5.399,12.79],
      [-3.952,-1.206,12.897],
      [4.221,1.345,12.806],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [5,2,3],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [4,8,10],
      [10,0,4],
      [12,5,1],
      [5,12,11],
      [11,2,5],
      [11,14,13],
      [2,11,13],
      [14,11,7],
      [7,6,14],
      [2,13,3],
      [15,3,13],
      [12,1,0],
      [0,10,12],
      [3,15,8],
      [8,4,3],
      [9,8,15],
      [7,11,12],
      [10,8,7],
      [7,12,10],
      [13,14,6],
      [9,15,6],
      [13,6,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.221,1.344],[1.842,5.399]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,6.16,0.65],[7.17,9.14,0.65],[10.15,12.12,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.76,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-120-amsterdam",
  name: "Wim Noordhoekkade 120",
  description: "De gevel aan de waterzijde is circa 4,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_01834/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
