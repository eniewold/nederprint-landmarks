// Stettineiland 99 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249565",
  origin: [120526.21,489793.18],
  groundHeight: 42.622,
  groundSamplePoints: [[0.957,4.692],[-4.793,-0.12]],
  groundNapM: -0.368,
  courts: 0,
  parts: [
  {
    vertices: [
      [-5.671,3.035,-0.55],
      [-1.994,6.115,-0.55],
      [5.664,-3.034,-0.55],
      [1.983,-6.111,-0.55],
      [0.8,-4.698,-0.55],
      [4.147,-1.222,-0.55],
      [-2.906,-0.269,-0.55],
      [0.774,2.808,-0.55],
      [-5.671,3.035,11.026],
      [-2.906,-0.269,14.938],
      [0.8,-4.698,8.068],
      [0.8,-4.698,9.789],
      [2.725,-2.008,8.133],
      [2.725,-2.008,10.533],
      [-1.994,6.115,11.031],
      [0.774,2.808,14.946],
      [1.983,-6.111,8.054],
      [5.664,-3.034,8.143],
      [4.147,-1.222,8.16],
      [4.147,-1.222,10.26],
    ],
    faces: [
      [6,0,1],
      [6,7,5],
      [4,2,3],
      [5,4,6],
      [7,6,1],
      [2,4,5],
      [8,0,6],
      [6,9,8],
      [10,6,4],
      [10,11,9],
      [6,10,9],
      [12,13,11],
      [11,10,12],
      [0,8,1],
      [14,1,8],
      [1,14,7],
      [15,7,14],
      [16,3,2],
      [2,17,16],
      [19,12,18],
      [12,19,13],
      [7,15,18],
      [18,5,7],
      [19,18,15],
      [16,4,3],
      [4,16,10],
      [5,18,17],
      [17,2,5],
      [8,9,14],
      [15,14,9],
      [9,11,13],
      [19,15,13],
      [9,13,15],
      [10,16,12],
      [18,12,17],
      [17,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.993,6.113],[-5.671,3.033]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.52,0.65],[6.53,8.17,0.65],[9.18,10.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.47,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-99-amsterdam",
  name: "Stettineiland 99",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
