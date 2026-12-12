// Reguliersgracht 72 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179944",
  origin: [121523.53,486160.19],
  groundHeight: 44.236,
  groundSamplePoints: [[5.218,0.134],[5.179,1.347],[5.257,-1.079],[6.267,0.168]],
  groundNapM: 1.246,
  parts: [
  {
    vertices: [
      [-3.906,2.233,-0.55],
      [3.791,2.529,-0.55],
      [3.946,-2.323,-0.55],
      [-3.161,-2.596,-0.55],
      [-3.234,-0.699,-0.55],
      [-4.591,-0.752,-0.55],
      [-3.203,-1.507,-0.55],
      [-3.675,2.241,-0.55],
      [-3.906,2.233,9.823],
      [-4.591,-0.752,9.677],
      [-3.234,-0.699,9.967],
      [3.791,2.529,14.761],
      [-3.675,2.241,9.873],
      [-3.675,2.241,14.759],
      [-3.203,-1.507,9.973],
      [-3.161,-2.596,14.875],
      [3.946,-2.323,14.877],
      [-3.203,-1.507,14.849],
      [-3.085,-1.511,14.849],
      [-3.085,-1.511,9.998],
    ],
    faces: [
      [2,6,4],
      [4,5,0],
      [4,1,2],
      [6,2,3],
      [4,0,7],
      [1,4,7],
      [9,0,5],
      [0,9,8],
      [9,5,4],
      [4,10,9],
      [12,13,11],
      [1,7,12],
      [12,11,1],
      [10,4,6],
      [6,14,10],
      [15,3,2],
      [2,16,15],
      [1,11,2],
      [16,2,11],
      [0,8,7],
      [12,7,8],
      [14,6,3],
      [14,15,17],
      [15,14,3],
      [14,17,19],
      [18,19,17],
      [13,12,19],
      [19,18,13],
      [10,14,19],
      [8,9,10],
      [10,19,12],
      [12,8,10],
      [16,11,18],
      [17,15,18],
      [13,18,11],
      [16,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.946,-2.335],[3.791,2.517]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.79,0.72],[4.87,7.26,0.58],[8.16,10.54,0.58],[11.44,13.82,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.74,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-72-amsterdam",
  name: "Reguliersgracht 72",
  description: "De gevel aan de waterzijde is circa 4,85 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01985/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
