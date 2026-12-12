// Nieuwe Prinsengracht 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183087",
  origin: [122184.18,486235.66],
  groundHeight: 44.282,
  groundSamplePoints: [[-2.028,6.935],[0.037,7.542],[-4.092,6.328],[-2.324,7.942]],
  groundNapM: 1.292,
  parts: [
  {
    vertices: [
      [-5.779,4.429,-0.55],
      [2.48,6.855,-0.55],
      [5.772,-4.421,-0.55],
      [-2.489,-6.856,-0.55],
      [-5.398,3.124,-0.55],
      [-4.39,4.837,-0.55],
      [-5.779,4.429,13.623],
      [-5.398,3.124,13.586],
      [-5.042,3.221,16.002],
      [-5.042,3.221,13.58],
      [-5.398,3.124,16.003],
      [-4.39,4.837,13.599],
      [2.48,6.855,15.999],
      [-4.39,4.837,16.014],
      [5.772,-4.421,15.876],
      [-2.489,-6.856,15.894],
      [-2.728,4.911,13.561],
      [-2.728,4.911,16.007],
    ],
    faces: [
      [4,0,5],
      [4,1,2],
      [2,3,4],
      [1,4,5],
      [7,0,4],
      [0,7,6],
      [7,10,8],
      [8,9,7],
      [0,6,11],
      [11,5,0],
      [11,13,12],
      [1,5,11],
      [11,12,1],
      [1,12,14],
      [14,2,1],
      [7,4,3],
      [7,15,10],
      [15,7,3],
      [14,3,2],
      [3,14,15],
      [17,11,16],
      [11,17,13],
      [9,8,17],
      [17,16,9],
      [6,7,9],
      [16,11,9],
      [6,9,11],
      [12,13,17],
      [8,15,17],
      [8,10,15],
      [12,17,14],
      [14,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.482,6.853],[-5.776,4.426]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.71,0.72],[4.79,6.9,0.58],[7.8,9.91,0.58],[10.81,12.92,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.56,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-16-amsterdam",
  name: "Nieuwe Prinsengracht 16",
  description: "De gevel aan de waterzijde is circa 8,61 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00430/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
