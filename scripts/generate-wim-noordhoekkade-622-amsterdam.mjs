// Wim Noordhoekkade 622 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246591",
  origin: [129495.81,484563.32],
  groundHeight: 45.612,
  groundSamplePoints: [[7.007,4.074],[6.325,5.237],[7.689,2.91],[7.913,4.605]],
  groundNapM: 2.622,
  parts: [
  {
    vertices: [
      [-5.156,0.393,-0.55],
      [4.479,5.719,-0.55],
      [4.914,4.976,-0.55],
      [7.021,0.957,-0.55],
      [-4.358,-5.721,-0.55],
      [-7.228,-0.805,-0.55],
      [-4.994,0.16,-0.55],
      [-2.438,-4.595,-0.55],
      [-4.994,0.16,3.183],
      [-5.156,0.393,3.188],
      [-7.228,-0.805,3.2],
      [4.914,4.976,9.103],
      [4.479,5.719,9.124],
      [-4.994,0.16,8.965],
      [-4.358,-5.721,3.097],
      [-2.438,-4.595,3.086],
      [-2.438,-4.595,8.835],
      [7.021,0.957,8.993],
    ],
    faces: [
      [6,1,2],
      [6,3,7],
      [6,4,5],
      [5,0,6],
      [3,6,2],
      [4,6,7],
      [0,9,8],
      [8,6,0],
      [5,10,9],
      [9,0,5],
      [1,12,11],
      [11,2,1],
      [8,13,12],
      [1,6,8],
      [8,12,1],
      [14,5,4],
      [5,14,10],
      [16,8,15],
      [8,16,13],
      [15,7,3],
      [15,17,16],
      [17,15,3],
      [15,4,7],
      [4,15,14],
      [2,11,17],
      [17,3,2],
      [9,10,8],
      [15,8,14],
      [10,14,8],
      [13,16,17],
      [11,12,13],
      [13,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.206,1.064],[4.478,5.718]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.65,0.65],[6.66,8.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.98,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-622-amsterdam",
  name: "Wim Noordhoekkade 622",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02526/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
