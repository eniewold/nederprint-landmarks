// Marnixkade 74 · pand 174991 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174991",
  origin: [120375.64,487983.46],
  groundHeight: 44.479,
  groundSamplePoints: [[-5.507,4.068],[-5.762,3.425],[-5.252,4.71],[-6.483,4.455]],
  groundNapM: 1.489,
  parts: [
  {
    vertices: [
      [-4.764,2.285,-0.55],
      [-3.743,4.856,-0.55],
      [6.405,1.008,-0.55],
      [4.569,-3.579,-0.55],
      [2.869,-4.589,-0.55],
      [-6.101,-1.146,-0.55],
      [-5.806,-0.396,-0.55],
      [-6.092,0.249,-0.55],
      [-5.412,1.999,-0.55],
      [-6.092,0.249,15.297],
      [-5.806,-0.396,15.292],
      [-5.412,1.999,15.294],
      [-3.743,4.856,15.281],
      [-4.764,2.285,15.287],
      [6.405,1.008,15.151],
      [-6.101,-1.146,15.294],
      [2.869,-4.589,15.178],
      [4.569,-3.579,15.161],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [6,7,8],
      [4,0,2],
      [0,4,6],
      [0,6,8],
      [10,7,6],
      [7,10,9],
      [11,8,7],
      [7,9,11],
      [12,1,0],
      [0,13,12],
      [1,12,14],
      [14,2,1],
      [16,5,4],
      [5,16,15],
      [10,6,5],
      [5,15,10],
      [8,11,13],
      [13,0,8],
      [2,14,3],
      [17,3,14],
      [17,4,3],
      [4,17,16],
      [10,15,16],
      [11,9,10],
      [14,12,13],
      [16,17,14],
      [11,10,13],
      [14,13,16],
      [16,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.757,4.818],[-6.108,-1.102]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.88,0.72],[4.07,5.95,0.65],[6.96,8.83,0.65],[9.84,11.72,0.65],[12.73,14.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.24,
    sill: false,
    ledge: 3.4,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-74-12174991-amsterdam",
  name: "Marnixkade 74 · pand 174991",
  description: "De gevel aan de waterzijde is circa 6,37 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02396/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
