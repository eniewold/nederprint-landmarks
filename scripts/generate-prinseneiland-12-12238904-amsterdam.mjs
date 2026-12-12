// Prinseneiland 12 · pand 238904 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238904",
  origin: [121000.79,488869.76],
  groundHeight: 43.92,
  groundSamplePoints: [[4.33,4.464],[-5.009,3.568]],
  groundNapM: 0.93,
  parts: [
  {
    vertices: [
      [-0.396,-8.023,-0.55],
      [-0.529,-8.175,-0.55],
      [-2.62,-8.358,-0.55],
      [-4.011,7.702,-0.55],
      [2.653,8.401,-0.55],
      [3.971,-7.64,-0.55],
      [3.803,-7.655,-0.55],
      [3.814,-7.796,-0.55],
      [0.783,-8.061,-0.55],
      [0.77,-7.921,-0.55],
      [-0.614,8.058,-0.55],
      [3.971,-7.64,8.992],
      [2.653,8.401,8.953],
      [-4.011,7.702,9.025],
      [-2.62,-8.358,9.034],
      [-0.614,8.058,10.393],
      [3.803,-7.655,9.066],
      [3.814,-7.796,9.067],
      [0.783,-8.061,10.402],
      [-0.529,-8.175,9.874],
      [-0.396,-8.023,9.932],
      [0.77,-7.921,10.401],
    ],
    faces: [
      [0,1,2],
      [0,3,10],
      [6,4,5],
      [9,7,8],
      [3,0,2],
      [4,6,10],
      [7,9,6],
      [9,0,10],
      [10,6,9],
      [4,12,5],
      [11,5,12],
      [13,3,2],
      [2,14,13],
      [10,15,12],
      [12,4,10],
      [11,6,5],
      [6,11,16],
      [6,16,7],
      [17,7,16],
      [17,8,7],
      [8,17,18],
      [14,2,1],
      [1,19,14],
      [20,0,9],
      [9,21,20],
      [21,9,8],
      [8,18,21],
      [3,13,10],
      [15,10,13],
      [0,20,19],
      [19,1,0],
      [12,15,16],
      [16,11,12],
      [18,17,21],
      [21,16,15],
      [16,21,17],
      [13,14,20],
      [21,15,20],
      [19,20,14],
      [13,20,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.652,8.399],[-4.012,7.699]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.13,0.72],[4.32,6.07,0.65],[7.08,8.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.2,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-12-12238904-amsterdam",
  name: "Prinseneiland 12 · pand 238904",
  description: "De gevel aan de waterzijde is circa 6,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000179/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
