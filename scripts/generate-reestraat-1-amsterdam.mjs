// Reestraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172242",
  origin: [120763.23,487274.15],
  groundHeight: 44.418,
  groundSamplePoints: [[4.147,-0.84],[4.322,1.729],[3.973,-3.409],[5.195,-0.911]],
  groundNapM: 1.428,
  parts: [
  {
    vertices: [
      [-2.413,6.014,-0.55],
      [1.929,5.743,-0.55],
      [3.152,4.404,-0.55],
      [2.452,-5.872,-0.55],
      [-3.129,-5.527,-0.55],
      [-1.037,5.928,-0.55],
      [-1.066,-5.654,-0.55],
      [-2.487,4.807,-0.55],
      [2.452,-5.872,13.523],
      [3.152,4.404,13.275],
      [-2.487,4.807,12.942],
      [-3.129,-5.527,12.847],
      [1.929,5.743,13.353],
      [-1.037,5.928,11.473],
      [-1.037,5.928,13.599],
      [-1.066,-5.654,13.815],
      [-2.413,6.014,11.467],
      [-2.487,4.807,13.741],
      [-1.04,4.785,13.62],
    ],
    faces: [
      [5,1,2],
      [2,3,6],
      [6,4,7],
      [7,0,5],
      [7,2,6],
      [2,7,5],
      [2,9,3],
      [8,3,9],
      [11,7,4],
      [7,11,10],
      [13,14,12],
      [1,5,13],
      [13,12,1],
      [11,4,6],
      [6,15,11],
      [16,0,7],
      [10,17,16],
      [16,7,10],
      [8,6,3],
      [6,8,15],
      [0,16,5],
      [13,5,16],
      [1,12,9],
      [9,2,1],
      [17,10,18],
      [14,13,18],
      [16,17,18],
      [18,13,16],
      [11,15,18],
      [18,10,11],
      [9,12,18],
      [15,8,9],
      [14,18,12],
      [15,9,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.451,-5.886],[3.15,4.389]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.15,0.72],[4.34,6.45,0.65],[7.46,9.57,0.65],[10.58,12.69,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.33,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "reestraat-1-amsterdam",
  name: "Reestraat 1",
  description: "De gevel aan de waterzijde is circa 10,3 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00709/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
