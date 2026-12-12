// Teldershof 86 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238973",
  origin: [114964.67,488180.15],
  groundHeight: 42.593,
  groundSamplePoints: [[5.466,2.914],[4.469,0.081]],
  groundNapM: -0.397,
  parts: [
  {
    vertices: [
      [-3.212,5.571,-0.55],
      [3.018,5.687,-0.55],
      [3.229,-5.566,-0.55],
      [-3.004,-5.684,-0.55],
      [3.125,-0.018,-0.55],
      [-3.107,-0.131,-0.55],
      [3.018,5.687,6.441],
      [-3.212,5.571,6.474],
      [-3.107,-0.131,8.007],
      [-3.004,-5.684,6.361],
      [3.125,-0.018,7.976],
      [3.229,-5.566,6.33],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [1,6,4],
      [10,4,6],
      [11,3,2],
      [3,11,9],
      [4,10,11],
      [11,2,4],
      [7,8,6],
      [10,6,8],
      [8,9,10],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.014,5.683],[-3.217,5.566]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.0,0.72],[4.19,5.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.55,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "teldershof-86-amsterdam",
  name: "Teldershof 86",
  description: "De gevel aan de waterzijde is circa 6,23 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_04-06-15_01341/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
