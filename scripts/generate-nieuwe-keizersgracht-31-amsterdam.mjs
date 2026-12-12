// Nieuwe Keizersgracht 31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169741",
  origin: [122248.12,486527.46],
  groundHeight: 43.645,
  groundSamplePoints: [[2.907,-9.97],[4.065,-9.628],[1.75,-10.312],[3.205,-10.977]],
  groundNapM: 0.655,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 4 m².",
  parts: [
  {
    vertices: [
      [-0.582,9.929,-0.55],
      [4.84,-7.977,-0.55],
      [0.211,-9.345,-0.55],
      [-3.598,3.296,-0.55],
      [-1.895,3.812,-0.55],
      [-2.276,5.071,-0.55],
      [-2.984,9.527,-0.55],
      [-3.598,3.296,14.044],
      [0.211,-9.345,14.109],
      [-1.895,3.812,14.038],
      [4.84,-7.977,14.091],
      [-0.582,9.929,14.0],
      [-2.984,9.527,14.007],
      [-2.276,5.071,14.031],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [0,5,6],
      [1,4,0],
      [5,0,4],
      [7,3,2],
      [2,8,7],
      [3,7,9],
      [9,4,3],
      [0,11,1],
      [10,1,11],
      [10,2,1],
      [2,10,8],
      [6,12,11],
      [11,0,6],
      [12,6,5],
      [5,13,12],
      [13,5,4],
      [4,9,13],
      [11,12,13],
      [8,10,9],
      [9,7,8],
      [11,13,9],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.21,-9.36],[4.839,-7.991]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.14,0.72],[5.22,7.44,0.58],[8.34,10.57,0.58],[11.47,13.69,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.05,
    sill: true,
    ledge: 4.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-keizersgracht-31-amsterdam",
  name: "Nieuwe Keizersgracht 31",
  description: "De gevel aan de waterzijde is circa 4,83 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02817/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
