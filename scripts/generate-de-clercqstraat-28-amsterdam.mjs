// De Clercqstraat 28 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162674",
  origin: [119880.61,487182.22],
  groundHeight: 44.854,
  groundSamplePoints: [[2.882,-7.903],[1.477,-8.415],[4.287,-7.39],[3.242,-8.889]],
  groundNapM: 1.864,
  parts: [
  {
    vertices: [
      [-0.39,-7.662,-0.55],
      [-0.431,-7.587,-0.55],
      [-5.233,5.609,-0.55],
      [0.398,7.659,-0.55],
      [5.229,-5.611,-0.55],
      [-4.731,4.227,-0.55],
      [0.813,6.521,-0.55],
      [-0.431,-7.587,16.645],
      [-0.39,-7.662,16.651],
      [5.229,-5.611,16.615],
      [-5.233,5.609,13.062],
      [-4.731,4.227,13.163],
      [0.813,6.521,15.77],
      [0.813,6.521,13.16],
      [-4.731,4.227,15.823],
      [0.398,7.659,13.076],
    ],
    faces: [
      [6,2,3],
      [5,4,1],
      [4,0,1],
      [2,6,5],
      [4,5,6],
      [7,1,0],
      [0,8,7],
      [9,0,4],
      [0,9,8],
      [10,2,5],
      [5,11,10],
      [11,14,12],
      [12,13,11],
      [2,10,3],
      [15,3,10],
      [3,15,6],
      [13,6,15],
      [11,5,1],
      [11,7,14],
      [7,11,1],
      [13,12,9],
      [4,6,13],
      [13,9,4],
      [10,11,13],
      [13,15,10],
      [7,8,9],
      [12,14,9],
      [7,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.39,-7.66],[5.228,-5.609]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.15,0.72],[4.34,6.48,0.65],[7.49,9.63,0.65],[10.64,12.78,0.65],[13.79,15.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.57,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-clercqstraat-28-amsterdam",
  name: "De Clercqstraat 28",
  description: "De gevel aan de waterzijde is circa 5,98 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00433/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
