// Prinsengracht 287 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174130",
  origin: [120697.47,487443.66],
  groundHeight: 44.162,
  groundSamplePoints: [[-8.85,1.776],[-9.971,0.59],[-9.898,1.837],[-10.043,-0.657]],
  groundNapM: 1.172,
  parts: [
  {
    vertices: [
      [-7.429,2.953,-0.55],
      [7.721,2.043,-0.55],
      [7.422,-2.944,-0.55],
      [-7.718,-2.036,-0.55],
      [-7.702,-1.748,-0.55],
      [-7.372,-1.77,-0.55],
      [-7.467,0.783,-0.55],
      [-7.554,0.789,-0.55],
      [7.581,-0.295,-0.55],
      [7.721,2.043,13.021],
      [-7.429,2.953,13.337],
      [-7.554,0.789,17.124],
      [-7.467,0.783,17.124],
      [-7.718,-2.036,12.531],
      [7.422,-2.944,12.805],
      [-7.372,-1.77,13.001],
      [-7.702,-1.748,12.998],
      [7.581,-0.295,17.113],
    ],
    faces: [
      [3,4,5],
      [6,7,0],
      [6,1,8],
      [5,2,3],
      [1,6,0],
      [2,5,8],
      [6,8,5],
      [0,10,9],
      [9,1,0],
      [10,0,7],
      [7,11,10],
      [11,7,6],
      [6,12,11],
      [13,3,2],
      [2,14,13],
      [4,16,5],
      [15,5,16],
      [15,6,5],
      [6,15,12],
      [1,9,8],
      [17,8,9],
      [8,17,14],
      [14,2,8],
      [13,4,3],
      [4,13,16],
      [11,12,10],
      [9,10,17],
      [12,17,10],
      [15,13,14],
      [15,17,12],
      [13,15,16],
      [17,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.43,2.945],[-7.72,-2.043]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.26,2.74,0.72],[4.16,5.84,0.58],[6.95,8.62,0.58],[9.52,11.2,0.58],[12.1,13.77,0.58]],
    depth: 0.26,
    arch: 0.35,
    crown: 14.13,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-287-amsterdam",
  name: "Prinsengracht 287",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02893/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
