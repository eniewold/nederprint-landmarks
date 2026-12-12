// De Clercqstraat 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156993",
  origin: [119885.81,487185.44],
  groundHeight: 44.958,
  groundSamplePoints: [[3.308,-9.064],[1.9,-9.58],[4.715,-8.548],[3.669,-10.05]],
  groundNapM: 1.968,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 12 m².",
  parts: [
  {
    vertices: [
      [0.783,6.628,-0.55],
      [5.659,-6.769,-0.55],
      [0.029,-8.831,-0.55],
      [-4.852,4.578,-0.55],
      [-4.373,3.264,-0.55],
      [1.227,5.408,-0.55],
      [0.783,6.628,13.243],
      [-4.852,4.578,13.243],
      [1.227,5.408,13.316],
      [5.659,-6.769,16.711],
      [1.227,5.408,15.947],
      [0.029,-8.831,16.751],
      [-4.373,3.264,13.322],
      [-4.373,3.264,15.992],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [3,7,6],
      [6,0,3],
      [0,6,5],
      [8,5,6],
      [8,10,9],
      [1,5,8],
      [8,9,1],
      [9,2,1],
      [2,9,11],
      [7,3,4],
      [4,12,7],
      [12,13,10],
      [10,8,12],
      [12,4,2],
      [12,11,13],
      [11,12,2],
      [6,7,8],
      [12,8,7],
      [9,10,13],
      [13,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.028,-8.829],[5.658,-6.765]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.17,0.72],[4.36,6.52,0.65],[7.53,9.69,0.65],[10.7,12.85,0.65],[13.86,16.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.66,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-clercqstraat-26-amsterdam",
  name: "De Clercqstraat 26",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00432/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
