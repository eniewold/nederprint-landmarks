// Nieuwe Prinsengracht 100 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181267",
  origin: [122476.46,486320.72],
  groundHeight: 43.975,
  groundSamplePoints: [[-2.398,8.159],[-3.6,7.801],[-1.196,8.516],[-2.697,9.165]],
  groundNapM: 0.985,
  parts: [
  {
    vertices: [
      [-4.421,6.153,-0.55],
      [0.387,7.582,-0.55],
      [4.421,-6.162,-0.55],
      [-0.393,-7.574,-0.55],
      [0.387,7.582,17.705],
      [-4.421,6.153,17.772],
      [4.421,-6.162,17.039],
      [-0.393,-7.574,17.106],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.39,7.579],[-4.417,6.15]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.91,0.72],[4.99,7.32,0.58],[8.22,10.56,0.58],[11.46,13.79,0.58],[14.69,17.03,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.67,
    sill: true,
    ledge: 4.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-100-amsterdam",
  name: "Nieuwe Prinsengracht 100",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02524/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
