// Marinierskade 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181494",
  origin: [123340.92,487504.77],
  groundHeight: 44.146,
  groundSamplePoints: [[1.739,6.588],[-0.222,7.103],[3.701,6.074],[2.006,7.604]],
  groundNapM: 1.156,
  parts: [
  {
    vertices: [
      [-2.526,6.321,-0.55],
      [5.32,4.264,-0.55],
      [2.518,-6.301,-0.55],
      [-5.328,-4.244,-0.55],
      [5.32,4.264,14.242],
      [-2.526,6.321,14.252],
      [2.518,-6.301,14.242],
      [-5.328,-4.244,14.252],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,6,1],
      [2,1,6],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.32,4.254],[-2.526,6.311]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.53,0.65],[6.54,8.21,0.65],[9.22,10.89,0.65],[11.9,13.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.2,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "marinierskade-3-amsterdam",
  name: "Marinierskade 3",
  description: "De gevel aan de waterzijde is circa 8,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01761/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
