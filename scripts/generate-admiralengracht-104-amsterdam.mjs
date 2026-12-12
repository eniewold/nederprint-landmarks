// Admiralengracht 104 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012148149",
  origin: [118954.29,486837.06],
  groundHeight: 43.453,
  groundSamplePoints: [[-5.983,-1.084],[-5.677,-2.774],[-6.289,0.606],[-7.017,-1.272]],
  groundNapM: 0.463,
  parts: [
  {
    vertices: [
      [-5.268,2.525,-0.55],
      [4.04,4.213,-0.55],
      [5.264,-2.547,-0.55],
      [-4.044,-4.235,-0.55],
      [0.42,3.557,-0.55],
      [2.044,-3.132,-0.55],
      [4.04,4.213,12.447],
      [0.42,3.557,12.489],
      [2.044,-3.132,14.618],
      [2.044,-3.132,12.57],
      [0.42,3.557,14.532],
      [-4.044,-4.235,14.819],
      [5.264,-2.547,12.534],
      [-5.268,2.525,14.72],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [7,10,9],
      [8,9,10],
      [9,3,5],
      [9,8,11],
      [3,9,11],
      [1,6,2],
      [12,2,6],
      [13,0,3],
      [3,11,13],
      [12,5,2],
      [5,12,9],
      [0,13,7],
      [7,4,0],
      [10,7,13],
      [6,7,9],
      [9,12,6],
      [11,8,10],
      [10,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.267,2.536],[-4.043,-4.224]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.8,3.76,0.72],[4.4,6.85,0.65],[7.86,10.31,0.65],[11.32,13.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.69,
    sill: false,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-104-amsterdam",
  name: "Admiralengracht 104",
  description: "De gevel aan de waterzijde is circa 6,87 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01200/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
