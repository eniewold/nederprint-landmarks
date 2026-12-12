// Bilderdijkkade 40 · pand 106699 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106699",
  origin: [119683.94,486935.36],
  groundHeight: 44.033,
  groundSamplePoints: [[7.411,3.018],[7.962,1.705],[6.859,4.332],[8.379,3.425]],
  groundNapM: 1.043,
  parts: [
  {
    vertices: [
      [7.271,-0.133,-0.55],
      [-5.019,-5.142,-0.55],
      [-7.258,0.168,-0.55],
      [-6.277,0.578,-0.55],
      [5.065,5.121,-0.55],
      [-7.0,0.276,-0.55],
      [-4.21,-4.813,-0.55],
      [-6.277,0.578,15.67],
      [-7.0,0.276,12.647],
      [-7.0,0.276,15.659],
      [-4.21,-4.813,13.019],
      [-4.21,-4.813,15.661],
      [-5.019,-5.142,12.581],
      [5.065,5.121,15.839],
      [7.271,-0.133,15.833],
      [-7.258,0.168,12.506],
    ],
    faces: [
      [0,3,4],
      [3,0,6],
      [5,1,2],
      [3,6,5],
      [1,5,6],
      [8,9,7],
      [3,5,8],
      [8,7,3],
      [9,8,10],
      [10,11,9],
      [12,1,6],
      [6,10,12],
      [3,7,4],
      [13,4,7],
      [4,13,14],
      [14,0,4],
      [2,15,5],
      [8,5,15],
      [15,2,1],
      [1,12,15],
      [10,6,0],
      [10,14,11],
      [14,10,0],
      [10,8,12],
      [15,12,8],
      [7,9,11],
      [14,13,7],
      [7,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.269,-0.131],[5.063,5.122]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.99,0.72],[4.18,6.17,0.65],[7.18,9.16,0.65],[10.17,12.16,0.65],[13.17,15.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.79,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-40-12106699-amsterdam",
  name: "Bilderdijkkade 40 · pand 106699",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00923/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
