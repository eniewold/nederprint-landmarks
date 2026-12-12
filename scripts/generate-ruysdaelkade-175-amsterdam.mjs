// Ruysdaelkade 175 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012091346",
  origin: [120919.43,485089.24],
  groundHeight: 43.599,
  groundSamplePoints: [[-6.983,-1.148],[-7.025,-2.4],[-6.94,0.105],[-8.032,-1.112]],
  groundNapM: 0.609,
  parts: [
  {
    vertices: [
      [-5.548,1.297,-0.55],
      [5.038,3.649,-0.55],
      [6.189,-1.103,-0.55],
      [-5.719,-3.712,-0.55],
      [-4.616,1.505,-0.55],
      [3.421,3.29,-0.55],
      [4.166,-1.546,-0.55],
      [-5.607,-0.421,-0.55],
      [5.038,3.649,13.778],
      [3.421,3.29,15.05],
      [6.189,-1.103,13.644],
      [-5.607,-0.421,14.59],
      [-5.607,-0.421,12.52],
      [-5.719,-3.712,14.677],
      [4.166,-1.546,15.236],
      [-5.559,-0.527,14.596],
      [-5.559,-0.527,12.522],
      [-4.616,1.505,14.597],
      [-4.616,1.505,12.547],
      [-5.548,1.297,12.518],
    ],
    faces: [
      [2,5,1],
      [5,2,6],
      [6,3,7],
      [7,0,4],
      [5,6,4],
      [6,7,4],
      [5,9,8],
      [8,1,5],
      [1,8,10],
      [10,2,1],
      [12,7,3],
      [12,13,11],
      [13,12,3],
      [10,6,2],
      [6,10,14],
      [12,11,16],
      [15,16,11],
      [15,18,16],
      [18,15,17],
      [13,3,6],
      [6,14,13],
      [18,17,9],
      [5,4,18],
      [18,9,5],
      [0,19,4],
      [18,4,19],
      [19,0,7],
      [7,12,19],
      [8,9,10],
      [14,10,9],
      [13,14,15],
      [15,11,13],
      [9,17,14],
      [15,14,17],
      [16,18,12],
      [19,12,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.548,1.311],[-5.719,-3.699]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.7,3.3,0.72],[4.23,5.99,0.58],[7.06,8.82,0.58],[9.78,11.53,0.58],[12.43,14.18,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.54,
    sill: true,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-175-amsterdam",
  name: "Ruysdaelkade 175",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00862/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
