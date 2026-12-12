// Annie Boshof 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252085",
  origin: [129392.43,484598.05],
  groundHeight: 44.87,
  groundSamplePoints: [[-5.917,5.199],[-5.031,6.206],[-6.802,4.192],[-6.705,5.893]],
  groundNapM: 1.88,
  parts: [
  {
    vertices: [
      [6.682,-2.301,-0.55],
      [3.141,-6.329,-0.55],
      [-6.673,2.296,-0.55],
      [-3.131,6.323,-0.55],
      [-1.606,4.981,-0.55],
      [-5.172,0.976,-0.55],
      [-1.606,4.981,9.605],
      [-1.606,4.981,6.819],
      [-5.172,0.976,6.688],
      [-5.172,0.976,9.552],
      [-3.131,6.323,6.815],
      [3.141,-6.329,9.593],
      [-6.673,2.296,6.684],
      [6.682,-2.301,9.647],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [3,10,4],
      [7,4,10],
      [8,5,1],
      [8,11,9],
      [11,8,1],
      [12,2,5],
      [5,8,12],
      [12,3,2],
      [3,12,10],
      [0,13,11],
      [11,1,0],
      [7,6,13],
      [0,4,7],
      [7,13,0],
      [8,7,10],
      [10,12,8],
      [9,11,6],
      [13,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.132,6.321],[-6.674,2.294]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.67,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "annie-boshof-11-amsterdam",
  name: "Annie Boshof 11",
  description: "De gevel aan de waterzijde is circa 5,36 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04539/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
