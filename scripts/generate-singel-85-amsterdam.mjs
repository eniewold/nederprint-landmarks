// Singel 85 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175175",
  origin: [121257.79,487709.75],
  groundHeight: 43.868,
  groundSamplePoints: [[-3.633,2.175],[-2.925,3.192],[-4.34,1.158],[-4.494,2.775]],
  groundNapM: 0.878,
  parts: [
  {
    vertices: [
      [-1.108,3.422,-0.55],
      [4.084,0.456,-0.55],
      [0.891,-3.405,-0.55],
      [-3.939,-0.644,-0.55],
      [0.932,2.258,-0.55],
      [2.541,1.339,-0.55],
      [2.431,-1.541,-0.55],
      [-2.017,-1.743,-0.55],
      [-1.108,3.422,14.425],
      [-3.939,-0.644,14.657],
      [-2.017,-1.743,18.374],
      [2.431,-1.541,13.456],
      [2.431,-1.541,15.842],
      [1.862,0.447,15.782],
      [2.541,1.339,15.756],
      [0.932,2.258,18.371],
      [4.084,0.456,15.782],
      [0.891,-3.405,13.649],
    ],
    faces: [
      [7,0,4],
      [6,5,1],
      [6,2,7],
      [0,7,3],
      [5,6,4],
      [6,7,4],
      [8,0,3],
      [3,9,8],
      [9,3,7],
      [7,10,9],
      [11,12,13],
      [4,15,14],
      [14,5,4],
      [5,14,1],
      [16,1,14],
      [6,11,2],
      [17,2,11],
      [1,16,11],
      [11,6,1],
      [12,11,16],
      [17,7,2],
      [7,17,10],
      [0,8,4],
      [15,4,8],
      [9,15,8],
      [15,9,10],
      [17,11,10],
      [15,10,13],
      [13,14,15],
      [13,10,11],
      [12,16,13],
      [14,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.109,3.438],[-3.94,-0.63]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.32,0.72],[4.4,6.29,0.58],[7.19,9.08,0.58],[9.98,11.88,0.58],[12.78,14.67,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.31,
    sill: true,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-85-amsterdam",
  name: "Singel 85",
  description: "De gevel aan de waterzijde is circa 4,96 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00408/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
