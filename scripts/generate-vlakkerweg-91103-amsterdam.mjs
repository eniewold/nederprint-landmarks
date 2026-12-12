// Vlakkerweg 91–103 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122569",
  origin: [121813.06,490874.78],
  groundHeight: 44.71,
  groundSamplePoints: [[4.473,5.71],[7.325,3.48],[5.12,6.537],[7.972,4.307]],
  groundNapM: 1.72,
  parts: [
  {
    vertices: [
      [-6.503,-3.349,-0.55],
      [-6.655,-3.237,-0.55],
      [-5.682,-2.024,-0.55],
      [-8.837,0.442,-0.55],
      [-2.065,9.101,-0.55],
      [9.343,0.181,-0.55],
      [2.567,-8.483,-0.55],
      [-0.629,-5.972,-0.55],
      [-1.705,-7.311,-0.55],
      [-6.601,-3.485,-0.55],
      [-8.837,0.442,11.096],
      [-5.682,-2.024,11.101],
      [-2.065,9.101,11.074],
      [-6.601,-3.485,11.105],
      [-1.705,-7.311,11.113],
      [2.567,-8.483,11.115],
      [9.343,0.181,11.093],
      [-0.629,-5.972,11.11],
      [-6.655,-3.237,11.104],
      [-6.503,-3.349,11.104],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [7,5,6],
      [0,8,9],
      [5,7,4],
      [8,0,7],
      [2,4,7],
      [7,0,2],
      [10,3,2],
      [2,11,10],
      [12,4,3],
      [3,10,12],
      [13,9,8],
      [8,14,13],
      [5,16,6],
      [15,6,16],
      [17,7,6],
      [6,15,17],
      [11,2,1],
      [1,18,11],
      [4,12,5],
      [16,5,12],
      [7,17,8],
      [14,8,17],
      [19,0,9],
      [9,13,19],
      [18,1,0],
      [0,19,18],
      [12,10,11],
      [15,16,17],
      [13,14,19],
      [11,18,19],
      [12,17,16],
      [17,19,14],
      [17,12,11],
      [11,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.345,0.186],[-2.062,9.107]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.58,0.72],[3.77,5.3,0.65],[6.31,7.85,0.65],[8.86,10.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.04,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "vlakkerweg-91103-amsterdam",
  name: "Vlakkerweg 91–103",
  description: "De gevel aan de waterzijde is circa 14,48 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00749/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
