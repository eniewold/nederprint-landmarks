// Admiralengracht 208 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012101456",
  origin: [118866.03,487333.17],
  groundHeight: 43.539,
  groundSamplePoints: [[-6.669,-1.196],[-6.392,-2.737],[-6.946,0.344],[-7.702,-1.382]],
  groundNapM: 0.549,
  parts: [
  {
    vertices: [
      [-5.894,2.116,-0.55],
      [4.785,4.035,-0.55],
      [5.892,-2.126,-0.55],
      [-4.786,-4.045,-0.55],
      [2.728,-2.694,-0.55],
      [1.873,3.513,-0.55],
      [0.231,-3.144,-0.55],
      [-2.054,-3.554,-0.55],
      [-3.18,2.603,-0.55],
      [-0.884,3.016,-0.55],
      [4.785,4.035,12.317],
      [1.873,3.513,12.551],
      [-0.884,3.016,14.719],
      [-3.18,2.603,17.344],
      [5.892,-2.126,12.259],
      [-5.894,2.116,14.188],
      [-4.786,-4.045,14.179],
      [2.728,-2.694,12.514],
      [-2.054,-3.554,17.356],
      [2.728,-2.694,14.612],
      [1.873,3.513,14.573],
      [0.231,-3.144,14.744],
    ],
    faces: [
      [3,8,7],
      [8,3,0],
      [2,5,1],
      [5,2,4],
      [9,7,8],
      [5,4,9],
      [9,4,6],
      [7,9,6],
      [5,11,10],
      [10,1,5],
      [8,13,12],
      [12,9,8],
      [1,10,14],
      [14,2,1],
      [16,0,3],
      [0,16,15],
      [14,4,2],
      [4,14,17],
      [16,3,7],
      [7,18,16],
      [11,20,17],
      [19,17,20],
      [21,7,6],
      [7,21,18],
      [9,12,11],
      [11,5,9],
      [20,11,12],
      [17,6,4],
      [17,19,21],
      [6,17,21],
      [0,15,8],
      [13,8,15],
      [14,10,11],
      [11,17,14],
      [12,13,21],
      [18,21,13],
      [20,12,19],
      [21,19,12],
      [18,15,16],
      [15,18,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.894,2.123],[-4.786,-4.038]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.79,0.72],[3.98,5.75,0.65],[6.76,8.54,0.65],[9.55,11.32,0.65],[12.33,14.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.75,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-208-amsterdam",
  name: "Admiralengracht 208",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00219/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
