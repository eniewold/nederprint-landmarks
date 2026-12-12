// Burgemeester Van Tienhovengracht 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012112880",
  origin: [117249.63,487763.43],
  groundHeight: 43.456,
  groundSamplePoints: [[1.445,5.39],[2.635,5.077],[0.256,5.703],[1.713,6.405]],
  groundNapM: 0.466,
  parts: [
  {
    vertices: [
      [-3.392,-3.305,-0.55],
      [-1.276,4.721,-0.55],
      [3.48,3.468,-0.55],
      [1.366,-4.558,-0.55],
      [-1.508,-3.8,-0.55],
      [-1.531,-3.888,-0.55],
      [-3.219,-3.623,-0.55],
      [-3.151,-3.368,-0.55],
      [-2.303,0.826,-0.55],
      [2.455,-0.423,-0.55],
      [-1.508,-3.8,5.644],
      [1.366,-4.558,5.649],
      [2.455,-0.423,7.942],
      [-1.276,4.721,5.702],
      [-2.303,0.826,7.931],
      [-3.392,-3.305,5.641],
      [3.48,3.468,5.716],
      [-3.151,-3.368,5.641],
      [-3.219,-3.623,5.499],
      [-1.531,-3.888,5.595],
    ],
    faces: [
      [7,5,6],
      [7,0,8],
      [9,1,2],
      [9,3,4],
      [5,7,4],
      [1,9,8],
      [8,9,4],
      [8,4,7],
      [10,4,3],
      [3,11,10],
      [9,12,11],
      [11,3,9],
      [13,1,8],
      [8,14,13],
      [15,8,0],
      [8,15,14],
      [1,13,2],
      [16,2,13],
      [18,7,6],
      [7,18,17],
      [18,6,5],
      [5,19,18],
      [15,0,7],
      [7,17,15],
      [4,10,19],
      [19,5,4],
      [2,16,9],
      [12,9,16],
      [17,18,19],
      [14,15,17],
      [11,12,10],
      [17,19,10],
      [14,10,12],
      [14,17,10],
      [13,14,12],
      [12,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.48,3.458],[-1.277,4.711]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.32,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.96,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-tienhovengracht-4-amsterdam",
  name: "Burgemeester Van Tienhovengracht 4",
  description: "De gevel aan de waterzijde is circa 4,92 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00903/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
