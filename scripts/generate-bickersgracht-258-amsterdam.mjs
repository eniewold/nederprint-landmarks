// Bickersgracht 258 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175538",
  origin: [121092.12,488853.62],
  groundHeight: 44.598,
  groundSamplePoints: [[-11.338,0.776],[-11.268,1.861],[-11.408,-0.309],[-12.386,0.844]],
  groundNapM: 1.608,
  parts: [
  {
    vertices: [
      [-10.132,-1.478,-0.55],
      [-9.851,2.861,-0.55],
      [-0.751,2.752,-0.55],
      [-0.651,1.611,-0.55],
      [0.14,1.592,-0.55],
      [2.039,1.611,-0.55],
      [10.431,1.611,-0.55],
      [10.164,-2.899,-0.55],
      [2.039,1.611,11.502],
      [0.14,1.592,11.502],
      [-0.651,1.611,11.502],
      [10.164,-2.899,11.513],
      [10.431,1.611,11.5],
      [-10.132,-1.478,11.512],
      [-0.751,2.752,11.499],
      [-9.851,2.861,11.5],
    ],
    faces: [
      [3,1,2],
      [7,5,6],
      [3,7,0],
      [1,3,0],
      [7,4,5],
      [7,3,4],
      [9,8,4],
      [5,4,8],
      [3,10,9],
      [9,4,3],
      [6,12,7],
      [11,7,12],
      [13,0,7],
      [7,11,13],
      [2,14,3],
      [10,3,14],
      [5,8,12],
      [12,6,5],
      [1,15,14],
      [14,2,1],
      [15,1,0],
      [0,13,15],
      [10,14,15],
      [12,8,11],
      [13,11,10],
      [10,15,13],
      [8,9,11],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.851,2.859],[-10.131,-1.481]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.68,0.72],[3.87,5.52,0.65],[6.53,8.17,0.65],[9.18,10.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.46,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "bickersgracht-258-amsterdam",
  name: "Bickersgracht 258",
  description: "De gevel aan de waterzijde is circa 4,35 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00611/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
