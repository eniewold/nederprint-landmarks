// Wim Noordhoekkade 638 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244100",
  origin: [129519.63,484525.23],
  groundHeight: 45.531,
  groundSamplePoints: [[5.903,3.473],[6.586,2.309],[5.219,4.637],[6.808,4.005]],
  groundNapM: 2.541,
  parts: [
  {
    vertices: [
      [6.013,0.622,-0.55],
      [6.106,0.463,-0.55],
      [-3.377,-5.111,-0.55],
      [-6.112,-0.454,-0.55],
      [3.372,5.119,-0.55],
      [5.979,0.679,-0.55],
      [3.529,-1.052,-0.55],
      [1.344,3.926,-0.55],
      [5.979,0.679,9.083],
      [3.372,5.119,9.097],
      [6.013,0.622,9.083],
      [3.529,-1.052,9.108],
      [6.106,0.463,9.083],
      [1.344,3.926,12.011],
      [1.344,3.926,9.117],
      [-6.112,-0.454,11.897],
      [-3.377,-5.111,11.91],
      [3.467,-0.851,12.016],
      [3.467,-0.851,9.108],
      [3.529,-1.052,12.016],
      [3.412,-0.883,9.108],
      [3.412,-0.883,12.015],
    ],
    faces: [
      [6,2,3],
      [7,4,5],
      [6,0,1],
      [7,6,3],
      [6,7,5],
      [6,5,0],
      [4,9,8],
      [8,5,4],
      [5,8,10],
      [10,0,5],
      [12,6,1],
      [6,12,11],
      [3,15,14],
      [14,7,3],
      [13,14,15],
      [7,14,9],
      [9,4,7],
      [15,3,2],
      [2,16,15],
      [10,12,0],
      [1,0,12],
      [14,13,17],
      [17,18,14],
      [20,21,11],
      [19,11,21],
      [11,2,6],
      [11,19,16],
      [2,11,16],
      [21,20,18],
      [18,17,21],
      [16,19,21],
      [13,15,21],
      [21,17,13],
      [16,21,15],
      [9,14,8],
      [12,10,18],
      [20,11,18],
      [18,8,14],
      [12,18,11],
      [8,18,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.105,0.462],[3.372,5.117]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.7,0.65],[6.71,8.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.05,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-638-amsterdam",
  name: "Wim Noordhoekkade 638",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02517/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
