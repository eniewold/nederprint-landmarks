// Nicolaas Witsenkade 43 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178260",
  origin: [121659.12,485706.89],
  groundHeight: 43.985,
  groundSamplePoints: [[-0.311,-6.775],[1.142,-6.853],[-1.764,-6.697],[-0.368,-7.823]],
  groundNapM: 0.995,
  parts: [
  {
    vertices: [
      [-2.615,5.625,-0.55],
      [3.105,5.272,-0.55],
      [2.668,-5.594,-0.55],
      [-0.636,-5.392,-0.55],
      [-0.639,-5.447,-0.55],
      [-3.145,-5.283,-0.55],
      [2.886,-0.167,-0.55],
      [-2.882,0.113,-0.55],
      [3.105,5.272,11.229],
      [-2.615,5.625,11.126],
      [-2.882,0.113,17.016],
      [-3.145,-5.283,11.649],
      [-0.639,-5.447,11.618],
      [-0.636,-5.392,11.673],
      [2.668,-5.594,11.644],
      [2.886,-0.167,17.04],
    ],
    faces: [
      [7,1,6],
      [6,2,3],
      [3,4,5],
      [1,7,0],
      [7,3,5],
      [3,7,6],
      [0,9,1],
      [8,1,9],
      [9,0,7],
      [7,10,9],
      [12,5,4],
      [5,12,11],
      [3,13,12],
      [12,4,3],
      [14,3,2],
      [3,14,13],
      [6,15,14],
      [14,2,6],
      [1,8,6],
      [15,6,8],
      [11,7,5],
      [7,11,10],
      [9,10,15],
      [15,8,9],
      [14,15,13],
      [11,12,13],
      [10,13,15],
      [10,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.145,-5.271],[2.667,-5.583]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.26,0.72],[4.34,6.13,0.58],[7.03,8.81,0.58],[9.71,11.5,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.14,
    sill: true,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-43-amsterdam",
  name: "Nicolaas Witsenkade 43",
  description: "De gevel aan de waterzijde is circa 5,82 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01131/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
