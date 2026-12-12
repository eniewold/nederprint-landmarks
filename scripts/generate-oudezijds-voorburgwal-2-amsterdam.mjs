// Oudezijds Voorburgwal 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177889",
  origin: [121823.45,487655.61],
  groundHeight: 44.191,
  groundSamplePoints: [[6.104,-3.215],[5.663,-4.454],[6.545,-1.976],[7.093,-3.567]],
  groundNapM: 1.201,
  parts: [
  {
    vertices: [
      [3.95,-5.238,-0.55],
      [-6.263,0.669,-0.55],
      [-3.312,5.056,-0.55],
      [5.714,-0.282,-0.55],
      [4.125,-5.03,-0.55],
      [-6.074,0.56,-0.55],
      [-5.398,1.955,-0.55],
      [-2.557,-1.474,-0.55],
      [-2.557,-1.474,10.72],
      [-2.557,-1.474,13.953],
      [-2.291,0.295,13.939],
      [-6.074,0.56,10.878],
      [-6.074,0.56,9.839],
      [-5.046,1.767,13.858],
      [-5.046,1.767,10.039],
      [-5.398,1.955,9.721],
      [-6.263,0.669,9.665],
      [5.714,-0.282,14.13],
      [-3.312,5.056,13.86],
      [3.95,-5.238,14.147],
      [4.125,-5.03,14.148],
      [-5.398,1.955,13.848],
    ],
    faces: [
      [7,2,3],
      [7,4,0],
      [5,1,6],
      [7,3,4],
      [7,5,6],
      [2,7,6],
      [8,9,10],
      [12,5,7],
      [12,8,11],
      [8,12,7],
      [11,14,12],
      [14,11,13],
      [16,6,1],
      [6,16,15],
      [2,18,3],
      [17,3,18],
      [4,20,19],
      [19,0,4],
      [8,7,0],
      [8,19,9],
      [19,8,0],
      [3,17,4],
      [20,4,17],
      [16,1,5],
      [5,12,16],
      [15,2,6],
      [15,21,18],
      [2,15,18],
      [21,15,14],
      [14,13,21],
      [13,11,8],
      [8,10,13],
      [17,18,10],
      [19,20,9],
      [10,9,17],
      [21,13,18],
      [20,17,9],
      [13,10,18],
      [16,12,15],
      [14,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.95,-5.24],[5.714,-0.285]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.87,0.72],[4.95,7.18,0.58],[8.08,10.31,0.58],[11.21,13.45,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.09,
    sill: true,
    ledge: 4.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-2-amsterdam",
  name: "Oudezijds Voorburgwal 2",
  description: "De gevel aan de waterzijde is circa 5,26 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01972/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
