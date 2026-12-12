// Stettineiland 97 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249564",
  origin: [120522.53,489790.1],
  groundHeight: 42.621,
  groundSamplePoints: [[-4.792,-0.119],[0.958,4.692]],
  groundNapM: -0.369,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.991,6.116,-0.55],
      [5.663,-3.031,-0.55],
      [1.983,-6.11,-0.55],
      [-5.671,3.036,-0.55],
      [0.286,-4.08,-0.55],
      [4.078,-1.138,-0.55],
      [-2.896,-0.279,-0.55],
      [0.782,2.802,-0.55],
      [0.782,2.802,14.943],
      [-1.991,6.116,11.046],
      [-5.671,3.036,11.029],
      [-2.896,-0.279,14.927],
      [1.983,-6.11,8.062],
      [5.663,-3.031,7.993],
      [4.078,-1.138,8.037],
      [0.286,-4.08,8.11],
      [4.078,-1.138,10.356],
      [0.286,-4.08,10.499],
    ],
    faces: [
      [7,3,0],
      [5,1,2],
      [3,7,6],
      [4,5,2],
      [6,7,4],
      [5,4,7],
      [0,9,7],
      [8,7,9],
      [10,3,6],
      [6,11,10],
      [13,2,1],
      [2,13,12],
      [3,10,0],
      [9,0,10],
      [5,14,13],
      [13,1,5],
      [12,4,2],
      [4,12,15],
      [7,8,14],
      [14,5,7],
      [16,14,8],
      [16,15,14],
      [15,16,17],
      [15,6,4],
      [15,17,11],
      [6,15,11],
      [11,8,10],
      [9,10,8],
      [12,13,14],
      [14,15,12],
      [16,8,17],
      [11,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.991,6.113],[-5.67,3.034]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.52,0.65],[6.53,8.18,0.65],[9.19,10.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.47,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-97-amsterdam",
  name: "Stettineiland 97",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
