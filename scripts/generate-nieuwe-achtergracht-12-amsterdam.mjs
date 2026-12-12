// Nieuwe Achtergracht 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182005",
  origin: [122170.53,486094.37],
  groundHeight: 43.582,
  groundSamplePoints: [[-2.403,8.614],[-1.4,8.925],[-3.406,8.303],[-2.714,9.617]],
  groundNapM: 0.592,
  parts: [
  {
    vertices: [
      [-4.011,6.707,-0.55],
      [-0.001,7.95,-0.55],
      [3.117,-2.11,-0.55],
      [1.273,-2.68,-0.55],
      [3.347,-9.373,-0.55],
      [1.178,-10.045,-0.55],
      [1.509,-3.441,-0.55],
      [-0.833,-3.554,-0.55],
      [-0.001,7.95,15.203],
      [-4.011,6.707,15.194],
      [-0.833,-3.554,15.098],
      [-0.833,-3.554,12.4],
      [1.509,-3.441,12.252],
      [1.509,-3.441,15.097],
      [1.273,-2.68,15.104],
      [3.117,-2.11,15.108],
      [1.178,-10.045,12.384],
      [3.347,-9.373,12.238],
    ],
    faces: [
      [3,1,2],
      [5,6,4],
      [6,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [0,9,1],
      [8,1,9],
      [13,11,12],
      [11,13,10],
      [3,14,12],
      [12,6,3],
      [13,12,14],
      [14,3,2],
      [2,15,14],
      [1,8,15],
      [15,2,1],
      [16,7,5],
      [7,16,11],
      [17,5,4],
      [5,17,16],
      [11,0,7],
      [11,10,9],
      [0,11,9],
      [6,12,17],
      [17,4,6],
      [15,8,14],
      [10,13,14],
      [9,14,8],
      [9,10,14],
      [11,16,12],
      [17,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.002,7.946],[-4.009,6.703]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.5,2.84,0.72],[4.34,6.19,0.65],[7.2,9.06,0.65],[10.07,11.93,0.65],[12.74,14.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.15,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-12-amsterdam",
  name: "Nieuwe Achtergracht 12",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00310/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
