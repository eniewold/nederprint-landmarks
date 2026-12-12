// Keizersgracht 767 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182815",
  origin: [121876.58,486407.79],
  groundHeight: 44.183,
  groundSamplePoints: [[1.058,-3.483],[-1.552,-4.283],[3.667,-2.683],[1.365,-4.487]],
  groundNapM: 1.193,
  parts: [
  {
    vertices: [
      [-5.861,0.624,-0.55],
      [4.557,3.765,-0.55],
      [5.882,-0.603,-0.55],
      [-4.557,-3.804,-0.55],
      [-5.136,-1.837,-0.55],
      [-5.358,-1.084,-0.55],
      [1.02,2.698,-0.55],
      [5.294,1.334,-0.55],
      [1.02,2.698,12.773],
      [1.02,2.698,9.899],
      [-5.861,0.624,12.807],
      [4.557,3.765,9.874],
      [1.486,0.969,12.799],
      [-5.358,-1.084,12.832],
      [-5.136,-1.837,14.103],
      [5.294,1.334,13.988],
      [5.882,-0.603,9.869],
      [-4.557,-3.804,9.931],
    ],
    faces: [
      [6,3,4],
      [6,5,0],
      [6,1,7],
      [3,6,2],
      [5,6,4],
      [2,6,7],
      [0,10,9],
      [9,6,0],
      [8,9,10],
      [6,9,11],
      [11,1,6],
      [8,12,9],
      [13,5,4],
      [4,14,13],
      [10,0,5],
      [5,13,10],
      [1,11,7],
      [15,7,11],
      [7,15,16],
      [16,2,7],
      [17,4,3],
      [4,17,14],
      [16,3,2],
      [3,16,17],
      [8,10,12],
      [13,12,10],
      [12,13,14],
      [11,9,12],
      [12,14,15],
      [15,11,12],
      [17,16,15],
      [15,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.557,-3.792],[5.881,-0.592]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.61,3.51,0.72],[4.34,6.68,0.65],[7.69,10.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.94,
    sill: false,
    ledge: 3.95,
  },
  {
    line: [[5.881,-0.592],[4.556,3.776]],
    margin: 0.37,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.42,0.65],[4.61,6.94,0.65],[7.95,10.27,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-767-amsterdam",
  name: "Keizersgracht 767",
  description: "De gevel aan de waterzijde is circa 10,92 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00970/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
