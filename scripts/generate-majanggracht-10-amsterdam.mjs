// Majanggracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012102323",
  origin: [123849.8,487938.78],
  groundHeight: 43.505,
  groundSamplePoints: [[6.708,-1.893],[7.025,-0.81],[6.391,-2.977],[7.715,-2.188]],
  groundNapM: 0.515,
  parts: [
  {
    vertices: [
      [-5.684,-0.766,-0.55],
      [-5.61,-0.543,-0.55],
      [-5.972,-0.442,-0.55],
      [-4.773,3.669,-0.55],
      [6.048,0.639,-0.55],
      [4.78,-3.696,-0.55],
      [-3.074,-1.496,-0.55],
      [-2.422,3.01,-0.55],
      [4.78,-3.696,15.938],
      [6.048,0.639,15.852],
      [-2.422,3.01,15.795],
      [-2.422,3.01,13.112],
      [-2.925,-1.018,13.137],
      [-2.925,-1.018,15.876],
      [-4.773,3.669,12.997],
      [-5.972,-0.442,12.991],
      [-5.61,-0.543,13.008],
      [-5.684,-0.766,13.008],
      [-3.074,-1.496,13.135],
      [-3.074,-1.496,15.886],
    ],
    faces: [
      [6,0,1],
      [1,2,3],
      [6,4,5],
      [7,6,1],
      [1,3,7],
      [4,6,7],
      [4,9,5],
      [8,5,9],
      [10,11,12],
      [12,13,10],
      [15,3,2],
      [3,15,14],
      [11,10,9],
      [4,7,11],
      [11,9,4],
      [0,16,1],
      [16,0,17],
      [15,2,1],
      [1,16,15],
      [3,14,7],
      [11,7,14],
      [13,12,18],
      [18,19,13],
      [17,0,6],
      [6,18,17],
      [18,6,5],
      [18,8,19],
      [8,18,5],
      [14,15,16],
      [12,11,16],
      [17,18,16],
      [14,16,11],
      [12,16,18],
      [9,10,13],
      [19,8,13],
      [9,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.778,-3.681],[6.046,0.653]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.0,0.72],[4.19,6.18,0.65],[7.19,9.18,0.65],[10.19,12.19,0.65],[13.2,15.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.83,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-10-amsterdam",
  name: "Majanggracht 10",
  description: "De gevel aan de waterzijde is circa 4,52 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02660/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
