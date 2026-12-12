// Admiralengracht 238 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012130146",
  origin: [118849.41,487425.59],
  groundHeight: 43.553,
  groundSamplePoints: [[-6.668,-1.198],[-6.391,-2.739],[-6.945,0.342],[-7.701,-1.384]],
  groundNapM: 0.563,
  parts: [
  {
    vertices: [
      [-5.893,2.113,-0.55],
      [4.786,4.034,-0.55],
      [5.894,-2.129,-0.55],
      [-4.785,-4.048,-0.55],
      [1.589,3.458,-0.55],
      [3.09,-2.633,-0.55],
      [-3.093,2.616,-0.55],
      [-0.818,3.025,-0.55],
      [0.28,-3.138,-0.55],
      [-2.009,-3.55,-0.55],
      [1.589,3.458,14.578],
      [1.589,3.458,12.313],
      [-0.818,3.025,14.693],
      [4.786,4.034,12.241],
      [3.09,-2.633,14.546],
      [3.09,-2.633,12.285],
      [0.28,-3.138,14.68],
      [5.894,-2.129,12.221],
      [-5.893,2.113,14.112],
      [-4.785,-4.048,14.142],
      [-2.009,-3.55,17.339],
      [-3.093,2.616,17.336],
    ],
    faces: [
      [5,1,2],
      [6,8,9],
      [0,9,3],
      [9,0,6],
      [1,5,4],
      [4,8,7],
      [8,6,7],
      [8,4,5],
      [7,12,11],
      [11,4,7],
      [10,11,12],
      [4,11,13],
      [13,1,4],
      [11,10,14],
      [14,15,11],
      [15,8,5],
      [15,14,16],
      [8,15,16],
      [1,13,17],
      [17,2,1],
      [18,0,3],
      [3,19,18],
      [17,5,2],
      [5,17,15],
      [16,9,8],
      [9,16,20],
      [19,3,9],
      [9,20,19],
      [0,18,6],
      [21,6,18],
      [6,21,12],
      [12,7,6],
      [13,11,15],
      [15,17,13],
      [14,10,16],
      [12,16,10],
      [20,18,19],
      [18,20,21],
      [20,16,21],
      [12,21,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.893,2.121],[-4.785,-4.04]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.72,0.65],[6.73,8.5,0.65],[9.51,11.27,0.65],[12.28,14.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.68,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-238-amsterdam",
  name: "Admiralengracht 238",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00238/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
