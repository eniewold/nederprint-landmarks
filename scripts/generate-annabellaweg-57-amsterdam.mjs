// Annabellaweg 57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240698",
  origin: [121895.76,491157.61],
  groundHeight: 44.586,
  groundSamplePoints: [[-5.795,1.595],[-5.394,3.041],[-6.195,0.149],[-6.807,1.875]],
  groundNapM: 1.596,
  parts: [
  {
    vertices: [
      [-3.692,4.143,-0.55],
      [5.285,1.67,-0.55],
      [3.685,-4.116,-0.55],
      [-5.293,-1.643,-0.55],
      [0.802,2.905,-0.55],
      [4.541,-1.019,-0.55],
      [4.479,-1.243,-0.55],
      [-0.806,-2.879,-0.55],
      [3.685,-4.116,7.216],
      [4.479,-1.243,7.22],
      [2.764,-1.092,8.698],
      [2.764,-1.092,8.193],
      [4.479,-1.243,8.528],
      [-3.692,4.143,7.095],
      [-5.293,-1.643,7.096],
      [-0.806,-2.879,9.894],
      [5.285,1.67,7.224],
      [0.802,2.905,9.897],
      [4.541,-1.019,7.22],
      [4.541,-1.019,8.527],
      [3.547,0.722,8.039],
      [3.547,0.722,8.665],
    ],
    faces: [
      [4,1,5],
      [6,2,7],
      [7,3,0],
      [6,4,5],
      [4,6,7],
      [4,7,0],
      [6,9,8],
      [8,2,6],
      [12,11,9],
      [11,12,10],
      [13,0,3],
      [3,14,13],
      [14,3,7],
      [7,15,14],
      [4,17,16],
      [16,1,4],
      [8,7,2],
      [7,8,15],
      [18,19,9],
      [5,18,6],
      [12,9,19],
      [9,6,18],
      [0,13,4],
      [17,4,13],
      [1,16,18],
      [18,5,1],
      [20,21,19],
      [19,18,20],
      [21,20,11],
      [11,10,21],
      [13,14,15],
      [15,17,13],
      [8,9,11],
      [17,15,11],
      [20,18,16],
      [8,11,15],
      [20,16,17],
      [17,11,20],
      [12,19,10],
      [21,10,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.693,4.128],[-5.294,-1.658]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.41,0.72],[4.6,6.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.38,
    sill: false,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "annabellaweg-57-amsterdam",
  name: "Annabellaweg 57",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01422/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
