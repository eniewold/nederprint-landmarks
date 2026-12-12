// Prinsengracht 340–342 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173830",
  origin: [120605.1,486840.37],
  groundHeight: 43.622,
  groundSamplePoints: [[4.476,1.167],[4.418,-0.285],[4.535,2.619],[5.525,1.124]],
  groundNapM: 0.632,
  parts: [
  {
    vertices: [
      [-4.174,0.254,-0.55],
      [3.246,4.11,-0.55],
      [3.011,-1.697,-0.55],
      [2.039,-1.658,-0.55],
      [-2.072,-3.792,-0.55],
      [0.249,-2.587,-0.55],
      [-0.047,-2.742,-0.55],
      [-2.116,1.323,-0.55],
      [0.432,2.648,-0.55],
      [2.039,-1.658,9.174],
      [3.011,-1.697,7.678],
      [-2.116,1.323,12.047],
      [-4.174,0.254,7.59],
      [3.246,4.11,7.647],
      [0.432,2.648,11.887],
      [-2.072,-3.792,7.508],
      [-0.047,-2.742,11.889],
      [0.249,-2.587,11.871],
    ],
    faces: [
      [0,6,4],
      [6,0,7],
      [2,8,1],
      [8,2,3],
      [6,7,5],
      [8,3,7],
      [3,5,7],
      [10,3,2],
      [3,10,9],
      [0,12,7],
      [11,7,12],
      [8,14,13],
      [13,1,8],
      [1,13,2],
      [10,2,13],
      [15,0,4],
      [0,15,12],
      [17,6,5],
      [6,17,16],
      [15,4,6],
      [6,16,15],
      [7,11,14],
      [14,8,7],
      [9,5,3],
      [5,9,17],
      [12,16,11],
      [16,12,15],
      [11,16,17],
      [17,14,11],
      [13,14,9],
      [9,10,13],
      [17,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.01,-1.683],[3.245,4.126]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.51,0.72],[5.59,7.79,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.43,
    sill: true,
    ledge: 5.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-340342-amsterdam",
  name: "Prinsengracht 340–342",
  description: "De gevel aan de waterzijde is circa 5,81 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02350/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
