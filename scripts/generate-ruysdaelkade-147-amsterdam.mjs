// Ruysdaelkade 147 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163502",
  origin: [120938.47,485202.6],
  groundHeight: 43.57,
  groundSamplePoints: [[-7.269,-1.469],[-7.313,-2.646],[-7.225,-0.292],[-8.318,-1.43]],
  groundNapM: 0.58,
  parts: [
  {
    vertices: [
      [-6.009,-3.889,-0.55],
      [-5.833,0.821,-0.55],
      [4.942,3.575,-0.55],
      [4.973,3.495,-0.55],
      [5.524,1.349,-0.55],
      [6.757,1.671,-0.55],
      [7.186,-0.117,-0.55],
      [4.091,-1.003,-0.55],
      [4.064,3.35,-0.55],
      [-6.009,-3.889,15.104],
      [4.091,-1.003,14.586],
      [6.757,1.671,12.484],
      [5.524,1.349,13.309],
      [7.186,-0.117,12.503],
      [4.973,3.495,13.309],
      [4.942,3.575,13.315],
      [-5.833,0.821,15.161],
      [4.064,3.35,14.649],
      [4.064,3.35,13.901],
      [3.776,0.026,14.618],
    ],
    faces: [
      [7,0,1],
      [8,2,3],
      [4,5,6],
      [8,7,1],
      [4,8,3],
      [7,4,6],
      [7,8,4],
      [10,0,7],
      [0,10,9],
      [4,12,11],
      [11,5,4],
      [5,11,6],
      [13,6,11],
      [3,14,12],
      [12,4,3],
      [2,15,14],
      [14,3,2],
      [13,7,6],
      [7,13,10],
      [9,1,0],
      [1,9,16],
      [1,16,18],
      [18,8,1],
      [17,18,16],
      [17,19,18],
      [8,18,15],
      [15,2,8],
      [9,10,19],
      [17,16,19],
      [9,19,16],
      [19,12,18],
      [13,11,12],
      [19,10,12],
      [15,18,14],
      [13,12,10],
      [14,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.832,0.835],[-6.008,-3.874]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.15,0.72],[5.23,7.7,0.58],[8.6,11.06,0.58],[11.96,14.42,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.06,
    sill: true,
    ledge: 4.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-147-amsterdam",
  name: "Ruysdaelkade 147",
  description: "De gevel aan de waterzijde is circa 4,71 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00454/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
