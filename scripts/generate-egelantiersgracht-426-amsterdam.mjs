// Egelantiersgracht 426 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170102",
  origin: [120503.69,487688.72],
  groundHeight: 43.823,
  groundSamplePoints: [[2.031,-5.371],[0.917,-5.755],[3.144,-4.987],[2.373,-6.364]],
  groundNapM: 0.833,
  parts: [
  {
    vertices: [
      [-0.632,-4.873,-0.55],
      [-3.88,4.2,-0.55],
      [-2.307,4.764,-0.55],
      [-0.507,3.426,-0.55],
      [1.184,4.031,-0.55],
      [3.821,-3.338,-0.55],
      [-0.507,3.426,15.131],
      [-2.307,4.764,15.103],
      [1.184,4.031,15.13],
      [-3.88,4.2,15.104],
      [-2.399,0.765,15.16],
      [-2.399,0.765,12.258],
      [-0.832,1.734,12.263],
      [-0.832,1.734,15.153],
      [0.219,0.186,12.25],
      [0.219,0.186,15.18],
      [-0.632,-4.873,15.248],
      [3.821,-3.338,15.247],
      [-0.681,-1.153,12.241],
      [-0.681,-1.153,15.195],
    ],
    faces: [
      [3,5,0],
      [3,1,2],
      [5,3,4],
      [1,3,0],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [1,9,7],
      [7,2,1],
      [13,11,12],
      [11,13,10],
      [13,12,14],
      [14,15,13],
      [9,1,0],
      [0,16,9],
      [17,0,5],
      [0,17,16],
      [4,8,5],
      [17,5,8],
      [15,14,18],
      [18,19,15],
      [11,10,18],
      [19,18,10],
      [10,9,16],
      [9,10,13],
      [6,7,13],
      [17,8,15],
      [19,10,16],
      [9,13,7],
      [19,16,17],
      [6,13,8],
      [15,19,17],
      [15,8,13],
      [14,12,11],
      [11,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.636,-4.863],[3.817,-3.327]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.88,0.72],[4.07,5.93,0.65],[6.94,8.81,0.65],[9.82,11.69,0.65],[12.7,14.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.2,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-426-amsterdam",
  name: "Egelantiersgracht 426",
  description: "De gevel aan de waterzijde is circa 4,71 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00747/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
