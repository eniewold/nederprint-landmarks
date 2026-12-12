// Oostenburgergracht 49–53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181505",
  origin: [123359.0,486860.56],
  groundHeight: 44.918,
  groundSamplePoints: [[-3.753,-6.537],[-6.7,-4.854],[-0.806,-8.22],[-4.274,-7.449]],
  groundNapM: 1.928,
  parts: [
  {
    vertices: [
      [-8.98,-2.0,-0.55],
      [-2.993,8.436,-0.55],
      [1.669,5.772,-0.55],
      [2.363,6.988,-0.55],
      [4.969,5.5,-0.55],
      [4.275,4.285,-0.55],
      [8.794,1.703,-0.55],
      [2.807,-8.732,-0.55],
      [-2.993,8.436,13.046],
      [-8.98,-2.0,13.06],
      [1.669,5.772,13.049],
      [8.794,1.703,13.052],
      [4.275,4.285,13.05],
      [2.807,-8.732,13.065],
      [4.969,5.5,13.048],
      [2.363,6.988,13.047],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [7,0,2],
      [3,5,2],
      [5,7,2],
      [8,1,0],
      [0,9,8],
      [1,8,2],
      [10,2,8],
      [5,12,6],
      [11,6,12],
      [6,11,7],
      [13,7,11],
      [4,14,5],
      [12,5,14],
      [15,3,2],
      [2,10,15],
      [3,15,4],
      [14,4,15],
      [9,0,7],
      [7,13,9],
      [10,8,9],
      [14,15,12],
      [13,11,12],
      [10,9,13],
      [10,12,15],
      [10,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.977,-1.999],[2.81,-8.73]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.07,0.72],[4.26,6.3,0.65],[7.31,9.34,0.65],[10.35,12.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.02,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgergracht-4953-amsterdam",
  name: "Oostenburgergracht 49–53",
  description: "De gevel aan de waterzijde is circa 13,57 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01517/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
