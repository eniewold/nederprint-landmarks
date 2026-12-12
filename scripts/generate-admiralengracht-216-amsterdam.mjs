// Admiralengracht 216 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012107961",
  origin: [118861.6,487357.82],
  groundHeight: 43.52,
  groundSamplePoints: [[-6.67,-1.201],[-6.947,0.339],[-6.394,-2.742],[-7.704,-1.387]],
  groundNapM: 0.53,
  parts: [
  {
    vertices: [
      [-5.895,2.111,-0.55],
      [4.784,4.03,-0.55],
      [5.891,-2.129,-0.55],
      [-4.787,-4.051,-0.55],
      [2.556,-2.73,-0.55],
      [1.519,3.443,-0.55],
      [1.519,3.443,12.32],
      [0.249,-3.144,-0.55],
      [-2.068,-3.562,-0.55],
      [-3.172,2.601,-0.55],
      [-0.887,3.012,-0.55],
      [5.891,-2.129,12.288],
      [4.784,4.03,12.319],
      [-5.895,2.111,14.18],
      [-4.787,-4.051,14.204],
      [2.556,-2.73,14.628],
      [2.556,-2.73,12.29],
      [1.519,3.443,14.64],
      [-2.068,-3.562,17.398],
      [-3.172,2.601,17.377],
      [-0.887,3.012,14.729],
      [0.249,-3.144,14.713],
    ],
    faces: [
      [5,1,2],
      [10,4,7],
      [0,8,3],
      [8,0,9],
      [4,10,5],
      [4,5,2],
      [10,8,9],
      [8,10,7],
      [1,12,11],
      [11,2,1],
      [13,0,3],
      [3,14,13],
      [6,17,15],
      [15,16,6],
      [11,4,2],
      [4,11,16],
      [14,3,8],
      [8,18,14],
      [0,13,9],
      [19,9,13],
      [9,19,20],
      [20,10,9],
      [10,20,6],
      [6,5,10],
      [17,6,20],
      [5,6,12],
      [12,1,5],
      [21,8,7],
      [8,21,18],
      [16,7,4],
      [16,15,21],
      [7,16,21],
      [18,13,14],
      [13,18,19],
      [16,11,6],
      [12,6,11],
      [20,19,21],
      [18,21,19],
      [17,20,15],
      [21,15,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.895,2.118],[-4.788,-4.043]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.76,0.65],[6.77,8.54,0.65],[9.55,11.33,0.65],[12.34,14.12,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.76,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-216-amsterdam",
  name: "Admiralengracht 216",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00224/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
