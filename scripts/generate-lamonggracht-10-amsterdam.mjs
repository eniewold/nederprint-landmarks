// Lamonggracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012133336",
  origin: [123677.64,487987.37],
  groundHeight: 43.505,
  groundSamplePoints: [[6.098,-1.771],[6.404,-0.713],[5.792,-2.83],[7.107,-2.063]],
  groundNapM: 0.515,
  parts: [
  {
    vertices: [
      [4.191,-3.529,-0.55],
      [-5.416,-0.743,-0.55],
      [-4.187,3.49,-0.55],
      [5.415,0.706,-0.55],
      [-3.53,-1.29,-0.55],
      [-1.653,2.756,-0.55],
      [-1.653,2.756,12.385],
      [-4.187,3.49,12.441],
      [5.415,0.706,15.057],
      [-1.653,2.756,15.147],
      [-5.416,-0.743,12.343],
      [-3.53,-1.29,12.302],
      [-1.868,1.847,15.149],
      [-1.868,1.847,12.363],
      [-3.53,-1.29,15.166],
      [4.191,-3.529,15.068],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [2,7,6],
      [6,5,2],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [11,1,4],
      [1,11,10],
      [14,13,11],
      [13,14,12],
      [3,8,0],
      [15,0,8],
      [10,2,1],
      [2,10,7],
      [11,4,0],
      [11,15,14],
      [15,11,0],
      [12,6,13],
      [6,12,9],
      [10,11,13],
      [6,7,13],
      [10,13,7],
      [15,8,12],
      [12,14,15],
      [9,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.189,-3.514],[5.413,0.721]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.84,0.72],[4.03,5.86,0.65],[6.87,8.7,0.65],[9.71,11.54,0.65],[12.55,14.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.03,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "lamonggracht-10-amsterdam",
  name: "Lamonggracht 10",
  description: "De gevel aan de waterzijde is circa 4,41 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02520/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
