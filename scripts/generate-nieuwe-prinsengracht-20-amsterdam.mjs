// Nieuwe Prinsengracht 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183084",
  origin: [122200.78,486240.56],
  groundHeight: 44.187,
  groundSamplePoints: [[-2.046,6.909],[-4.128,6.297],[0.035,7.521],[-2.342,7.917]],
  groundNapM: 1.197,
  parts: [
  {
    vertices: [
      [5.788,-4.424,-0.55],
      [-2.45,-6.852,-0.55],
      [-5.831,4.393,-0.55],
      [2.495,6.84,-0.55],
      [-2.45,-6.852,15.85],
      [5.788,-4.424,15.874],
      [2.495,6.84,15.968],
      [-5.831,4.393,15.943],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.498,6.838],[-5.829,4.39]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.46,0.72],[4.54,6.55,0.58],[7.45,9.46,0.58],[10.36,12.36,0.58],[13.26,15.27,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.91,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-20-amsterdam",
  name: "Nieuwe Prinsengracht 20",
  description: "De gevel aan de waterzijde is circa 8,68 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00434/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
