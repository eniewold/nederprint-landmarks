// Lamonggracht 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012069522",
  origin: [123700.73,487966.66],
  groundHeight: 43.485,
  groundSamplePoints: [[-6.086,1.769],[-5.77,2.852],[-6.403,0.686],[-7.094,2.063]],
  groundNapM: 0.495,
  parts: [
  {
    vertices: [
      [-4.156,3.541,-0.55],
      [5.422,0.751,-0.55],
      [4.166,-3.573,-0.55],
      [-5.422,-0.79,-0.55],
      [0.758,-2.583,-0.55],
      [-3.688,-1.293,-0.55],
      [-2.463,3.048,-0.55],
      [1.773,1.814,-0.55],
      [5.422,0.751,13.151],
      [1.773,1.814,13.165],
      [-2.463,3.048,14.554],
      [-4.156,3.541,12.08],
      [1.773,1.814,16.228],
      [4.166,-3.573,13.168],
      [-5.422,-0.79,12.072],
      [-3.688,-1.293,14.604],
      [0.844,0.503,16.041],
      [0.844,0.503,13.172],
      [0.758,-2.583,13.181],
      [0.758,-2.583,16.36],
    ],
    faces: [
      [6,3,0],
      [1,4,7],
      [4,1,2],
      [3,6,5],
      [5,7,4],
      [7,5,6],
      [7,9,8],
      [8,1,7],
      [0,11,6],
      [10,6,11],
      [6,10,9],
      [9,7,6],
      [12,9,10],
      [1,8,2],
      [13,2,8],
      [14,0,3],
      [0,14,11],
      [14,3,5],
      [5,15,14],
      [9,12,16],
      [16,17,9],
      [13,4,2],
      [4,13,18],
      [17,16,18],
      [19,18,16],
      [18,5,4],
      [18,19,15],
      [5,18,15],
      [14,15,10],
      [10,11,14],
      [8,9,17],
      [18,13,17],
      [8,17,13],
      [12,10,16],
      [15,19,16],
      [15,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.158,3.556],[-5.423,-0.775]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,6.17,0.65],[7.18,9.15,0.65],[10.16,12.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.77,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "lamonggracht-13-amsterdam",
  name: "Lamonggracht 13",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02714/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
