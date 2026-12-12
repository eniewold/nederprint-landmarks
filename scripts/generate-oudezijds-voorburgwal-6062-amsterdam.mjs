// Oudezijds Voorburgwal 60–62 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171327",
  origin: [121748.06,487536.81],
  groundHeight: 43.95,
  groundSamplePoints: [[7.507,-4.048],[7.109,-4.701],[7.904,-3.396],[8.404,-4.595]],
  groundNapM: 0.96,
  parts: [
  {
    vertices: [
      [7.149,-2.038,-0.55],
      [5.56,-4.648,-0.55],
      [-7.091,2.023,-0.55],
      [-5.683,4.694,-0.55],
      [-6.642,2.877,-0.55],
      [-2.301,2.919,-0.55],
      [-2.887,0.818,8.643],
      [-2.887,0.818,5.906],
      [-6.642,2.877,5.797],
      [-6.642,2.877,8.547],
      [-2.714,1.121,8.632],
      [-2.714,1.121,5.893],
      [-7.091,2.023,8.579],
      [5.56,-4.648,8.893],
      [7.149,-2.038,8.795],
      [-5.683,4.694,5.719],
      [-2.301,2.919,8.561],
      [-2.301,2.919,5.813],
    ],
    faces: [
      [5,2,4],
      [4,3,5],
      [5,0,1],
      [2,5,1],
      [8,9,7],
      [6,7,9],
      [10,11,7],
      [7,6,10],
      [12,2,1],
      [1,13,12],
      [0,14,1],
      [13,1,14],
      [8,4,2],
      [8,12,9],
      [12,8,2],
      [15,3,4],
      [4,8,15],
      [16,17,11],
      [11,10,16],
      [3,15,5],
      [17,5,15],
      [17,16,14],
      [0,5,17],
      [17,14,0],
      [7,11,8],
      [15,8,17],
      [11,17,8],
      [9,12,6],
      [14,16,10],
      [13,6,12],
      [14,10,13],
      [6,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.559,-4.651],[7.149,-2.041]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.68,0.72],[5.76,8.13,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.77,
    sill: true,
    ledge: 5.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-6062-amsterdam",
  name: "Oudezijds Voorburgwal 60–62",
  description: "De gevel aan de waterzijde is circa 3,06 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02043/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
