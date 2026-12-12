// Annie Boshof 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252086",
  origin: [129395.98,484602.07],
  groundHeight: 44.82,
  groundSamplePoints: [[-5.924,5.206],[-6.81,4.199],[-5.038,6.212],[-6.712,5.899]],
  groundNapM: 1.83,
  parts: [
  {
    vertices: [
      [6.673,-2.292,-0.55],
      [3.132,-6.321,-0.55],
      [-6.681,2.302,-0.55],
      [-3.139,6.328,-0.55],
      [-1.352,4.758,-0.55],
      [-4.239,0.155,-0.55],
      [-3.139,6.328,6.785],
      [-6.681,2.302,6.734],
      [-4.239,0.155,9.553],
      [-4.239,0.155,6.697],
      [3.132,-6.321,9.725],
      [6.673,-2.292,9.74],
      [-3.031,1.505,9.558],
      [-3.031,1.505,6.714],
      [-1.352,4.758,9.552],
      [-1.352,4.758,6.758],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [7,3,2],
      [3,7,6],
      [9,5,1],
      [9,10,8],
      [10,9,1],
      [9,2,5],
      [2,9,7],
      [0,11,10],
      [10,1,0],
      [8,13,9],
      [13,8,12],
      [12,15,13],
      [15,12,14],
      [3,6,15],
      [15,4,3],
      [15,14,11],
      [0,4,15],
      [15,11,0],
      [9,13,7],
      [6,7,13],
      [15,6,13],
      [8,10,12],
      [11,14,12],
      [11,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.139,6.327],[-6.682,2.301]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.08,0.72],[4.27,6.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.7,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "annie-boshof-13-amsterdam",
  name: "Annie Boshof 13",
  description: "De gevel aan de waterzijde is circa 5,36 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04540/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
