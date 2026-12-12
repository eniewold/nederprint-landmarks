// Oudezijds Achterburgwal 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177991",
  origin: [121831.96,487486.17],
  groundHeight: 43.768,
  groundSamplePoints: [[-5.217,3.167],[-4.767,3.893],[-5.668,2.441],[-6.11,3.721]],
  groundNapM: 0.778,
  parts: [
  {
    vertices: [
      [-4.971,1.007,-0.55],
      [-3.169,3.911,-0.55],
      [4.841,-1.044,-0.55],
      [3.538,-3.956,-0.55],
      [-3.169,3.911,9.063],
      [-4.971,1.007,9.01],
      [4.841,-1.044,8.924],
      [3.538,-3.956,8.869],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.169,3.907],[-4.972,1.003]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.78,0.72],[3.97,5.65,0.65],[6.66,8.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.98,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-13-amsterdam",
  name: "Oudezijds Achterburgwal 13",
  description: "De gevel aan de waterzijde is circa 3,42 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01542/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
