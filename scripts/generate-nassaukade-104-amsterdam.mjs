// Nassaukade 104 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164577",
  origin: [120145.44,487614.19],
  groundHeight: 43.549,
  groundSamplePoints: [[7.377,-2.884],[6.822,-4.307],[7.931,-1.46],[8.355,-3.265]],
  groundNapM: 0.559,
  parts: [
  {
    vertices: [
      [6.574,-1.54,-0.55],
      [5.865,-3.31,-0.55],
      [5.795,-3.28,-0.55],
      [5.014,-5.249,-0.55],
      [-7.271,-0.451,-0.55],
      [-4.988,5.259,-0.55],
      [7.233,0.444,-0.55],
      [6.475,-1.499,-0.55],
      [4.262,-4.956,-0.55],
      [6.277,0.82,-0.55],
      [6.475,-1.499,14.665],
      [7.233,0.444,14.649],
      [6.574,-1.54,14.365],
      [-4.988,5.259,17.555],
      [-7.271,-0.451,16.979],
      [6.277,0.82,17.509],
      [5.014,-5.249,14.687],
      [5.795,-3.28,14.642],
      [5.865,-3.31,14.43],
      [4.262,-4.956,16.935],
    ],
    faces: [
      [9,8,4],
      [4,5,9],
      [9,6,7],
      [2,0,1],
      [8,2,3],
      [2,9,7],
      [0,2,7],
      [8,9,2],
      [6,11,7],
      [10,7,11],
      [7,10,12],
      [12,0,7],
      [14,5,4],
      [5,14,13],
      [9,15,11],
      [11,6,9],
      [2,17,3],
      [16,3,17],
      [18,2,1],
      [2,18,17],
      [0,12,1],
      [18,1,12],
      [19,4,8],
      [4,19,14],
      [16,8,3],
      [8,16,19],
      [5,13,15],
      [15,9,5],
      [11,15,10],
      [18,12,17],
      [19,16,17],
      [19,10,15],
      [10,17,12],
      [10,19,17],
      [14,19,15],
      [15,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.01,-5.24],[7.228,0.453]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.52,0.72],[4.6,6.64,0.58],[7.54,9.59,0.58],[10.49,12.53,0.58],[13.43,15.47,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.11,
    sill: true,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-104-amsterdam",
  name: "Nassaukade 104",
  description: "De gevel aan de waterzijde is circa 6,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01379/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
