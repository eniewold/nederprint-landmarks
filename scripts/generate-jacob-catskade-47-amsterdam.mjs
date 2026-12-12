// Jacob Catskade 47 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167231",
  origin: [120250.16,488236.53],
  groundHeight: 43.334,
  groundSamplePoints: [[-2.441,6.082],[-4.312,5.361],[-0.57,6.803],[-2.819,7.061]],
  groundNapM: 0.344,
  parts: [
  {
    vertices: [
      [-5.697,3.38,-0.55],
      [1.786,6.264,-0.55],
      [5.688,-3.97,-0.55],
      [1.959,-5.416,-0.55],
      [1.552,-4.347,-0.55],
      [-2.205,-5.778,-0.55],
      [4.881,-1.852,-0.55],
      [-2.668,-4.562,-0.55],
      [1.552,-4.347,13.337],
      [1.959,-5.416,13.321],
      [5.688,-3.97,13.321],
      [-2.668,-4.562,13.355],
      [-2.205,-5.778,13.337],
      [4.881,-1.852,13.352],
      [1.786,6.264,15.749],
      [-5.697,3.38,15.737],
      [-2.668,-4.562,16.395],
      [4.881,-1.852,16.421],
    ],
    faces: [
      [4,6,2],
      [2,3,4],
      [4,5,7],
      [4,0,1],
      [6,4,1],
      [0,4,7],
      [9,4,3],
      [4,9,8],
      [9,3,2],
      [2,10,9],
      [12,7,5],
      [7,12,11],
      [12,5,4],
      [4,8,12],
      [6,13,10],
      [10,2,6],
      [0,15,1],
      [14,1,15],
      [11,0,7],
      [11,16,15],
      [0,11,15],
      [1,14,13],
      [13,6,1],
      [17,13,14],
      [16,11,13],
      [13,17,16],
      [14,15,16],
      [16,17,14],
      [9,10,8],
      [11,12,8],
      [13,8,10],
      [13,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.786,6.264],[-5.697,3.38]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.45,3.67,0.72],[4.66,7.38,0.65],[8.39,11.1,0.65],[12.11,14.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.74,
    sill: false,
    ledge: 4.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-47-amsterdam",
  name: "Jacob Catskade 47",
  description: "De gevel aan de waterzijde is circa 8,02 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00340/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
