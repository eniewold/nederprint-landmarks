// Nieuwe Keizersgracht 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170493",
  origin: [122350.27,486550.91],
  groundHeight: 43.661,
  groundSamplePoints: [[1.119,-3.216],[3.365,-2.551],[-1.128,-3.881],[1.417,-4.223]],
  groundNapM: 0.671,
  parts: [
  {
    vertices: [
      [5.23,-0.577,-0.55],
      [-3.756,-3.237,-0.55],
      [-4.961,0.832,-0.55],
      [1.519,3.033,-0.55],
      [5.861,0.563,-0.55],
      [5.697,0.267,-0.55],
      [-4.153,-1.9,-0.55],
      [-0.0,2.501,-0.55],
      [5.697,0.267,13.286],
      [5.861,0.563,12.697],
      [-4.153,-1.9,15.261],
      [-3.756,-3.237,13.291],
      [5.23,-0.577,12.396],
      [1.519,3.033,13.22],
      [-0.0,2.501,15.442],
      [-4.961,0.832,15.479],
      [2.972,0.716,15.223],
    ],
    faces: [
      [3,4,5],
      [7,1,6],
      [7,6,2],
      [0,3,5],
      [1,7,0],
      [3,0,7],
      [4,9,5],
      [8,5,9],
      [11,6,1],
      [6,11,10],
      [12,1,0],
      [1,12,11],
      [7,14,13],
      [13,3,7],
      [2,15,14],
      [14,7,2],
      [10,2,6],
      [2,10,15],
      [3,13,9],
      [9,4,3],
      [5,8,12],
      [12,0,5],
      [16,14,10],
      [15,10,14],
      [16,8,13],
      [13,14,16],
      [9,13,8],
      [12,8,16],
      [16,10,11],
      [11,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.758,-3.252],[5.229,-0.591]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.64,3.24,0.72],[4.18,6.26,0.65],[7.29,9.37,0.65],[10.23,12.32,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.24,
    sill: false,
    ledge: 3.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-keizersgracht-73-amsterdam",
  name: "Nieuwe Keizersgracht 73",
  description: "De gevel aan de waterzijde is circa 9,37 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02838/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
