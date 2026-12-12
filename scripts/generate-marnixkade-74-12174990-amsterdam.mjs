// Marnixkade 74 · pand 174990 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174990",
  origin: [120378.09,487989.31],
  groundHeight: 44.429,
  groundSamplePoints: [[-6.892,0.9],[-6.614,1.599],[-7.169,0.202],[-7.867,1.288]],
  groundNapM: 1.439,
  parts: [
  {
    vertices: [
      [3.955,-4.841,-0.55],
      [-6.193,-0.994,-0.55],
      [-5.082,1.801,-0.55],
      [-5.362,2.45,-0.55],
      [-4.662,4.2,-0.55],
      [-4.011,4.478,-0.55],
      [-3.92,4.713,-0.55],
      [7.122,0.545,-0.55],
      [6.91,-0.039,-0.55],
      [6.02,0.321,-0.55],
      [-4.011,4.478,15.294],
      [-4.662,4.2,15.3],
      [-5.362,2.45,15.306],
      [-3.92,4.713,15.293],
      [6.91,-0.039,15.198],
      [7.122,0.545,15.196],
      [-5.082,1.801,15.303],
      [-6.193,-0.994,15.313],
      [3.955,-4.841,15.223],
      [6.02,0.321,15.206],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [9,6,7],
      [7,8,9],
      [9,0,2],
      [2,4,5],
      [6,9,5],
      [9,2,5],
      [4,11,10],
      [10,5,4],
      [11,4,3],
      [3,12,11],
      [13,6,5],
      [5,10,13],
      [7,15,8],
      [14,8,15],
      [6,13,15],
      [15,7,6],
      [16,3,2],
      [3,16,12],
      [18,1,0],
      [1,18,17],
      [16,2,1],
      [1,17,16],
      [14,9,8],
      [9,14,19],
      [9,19,0],
      [18,0,19],
      [16,17,18],
      [11,12,16],
      [15,13,19],
      [19,14,15],
      [16,18,19],
      [10,11,16],
      [10,19,13],
      [10,16,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.216,3.979],[-6.177,-0.958]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.89,0.72],[4.08,5.95,0.65],[6.96,8.84,0.65],[9.85,11.73,0.65],[12.74,14.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.26,
    sill: false,
    ledge: 3.41,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-74-12174990-amsterdam",
  name: "Marnixkade 74 · pand 174990",
  description: "De gevel aan de waterzijde is circa 5,31 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02397/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
