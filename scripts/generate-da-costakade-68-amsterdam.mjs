// Da Costakade 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153010",
  origin: [119873.27,487028.18],
  groundHeight: 43.949,
  groundSamplePoints: [[8.86,1.524],[9.115,0.068],[8.605,2.979],[9.894,1.705]],
  groundNapM: 0.959,
  parts: [
  {
    vertices: [
      [-9.875,0.889,-0.55],
      [7.021,4.198,-0.55],
      [7.48,1.818,-0.55],
      [7.371,1.798,-0.55],
      [8.04,-1.622,-0.55],
      [-5.155,-4.206,-0.55],
      [-5.805,-0.861,-0.55],
      [-9.4,-1.564,-0.55],
      [-6.056,1.638,-0.55],
      [-5.189,-4.035,-0.55],
      [7.021,4.198,14.016],
      [-6.056,1.638,5.064],
      [-6.056,1.638,13.694],
      [-9.875,0.889,5.102],
      [-9.4,-1.564,5.209],
      [-5.155,-4.206,13.745],
      [8.04,-1.622,14.07],
      [7.371,1.798,14.036],
      [7.48,1.818,14.039],
      [-5.189,-4.035,13.744],
      [-5.189,-4.035,5.311],
      [-5.805,-0.861,5.173],
    ],
    faces: [
      [6,0,8],
      [3,1,2],
      [9,4,5],
      [3,9,6],
      [0,6,7],
      [1,3,8],
      [9,3,4],
      [6,8,3],
      [11,12,10],
      [1,8,11],
      [11,10,1],
      [13,0,7],
      [7,14,13],
      [15,5,4],
      [4,16,15],
      [17,3,2],
      [2,18,17],
      [1,10,2],
      [18,2,10],
      [0,13,11],
      [11,8,0],
      [3,17,4],
      [16,4,17],
      [20,9,5],
      [20,15,19],
      [15,20,5],
      [12,11,20],
      [20,19,12],
      [21,6,9],
      [9,20,21],
      [21,7,6],
      [7,21,14],
      [18,10,17],
      [15,16,19],
      [12,19,17],
      [12,17,10],
      [17,19,16],
      [11,13,21],
      [21,20,11],
      [14,21,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.04,-1.62],[7.02,4.201]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.59,0.72],[4.78,7.05,0.65],[7.92,10.2,0.65],[11.19,13.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.98,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-68-amsterdam",
  name: "Da Costakade 68",
  description: "De gevel aan de waterzijde is circa 5,91 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00612/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
