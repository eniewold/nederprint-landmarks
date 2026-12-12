// Prinsengracht 179 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176623",
  origin: [120900.53,487895.08],
  groundHeight: 44.072,
  groundSamplePoints: [[-3.806,2.174],[-4.258,1.411],[-3.353,2.937],[-4.709,2.71]],
  groundNapM: 1.082,
  parts: [
  {
    vertices: [
      [1.664,-2.965,-0.55],
      [-3.551,-0.029,-0.55],
      [-3.441,0.162,-0.55],
      [-3.351,0.111,-0.55],
      [-1.77,2.782,-0.55],
      [-1.851,2.831,-0.55],
      [-1.74,3.022,-0.55],
      [3.47,0.085,-0.55],
      [-0.938,2.569,-0.55],
      [-3.45,-0.084,-0.55],
      [3.47,0.085,13.462],
      [-0.938,2.569,11.968],
      [-0.938,2.569,13.409],
      [-1.74,3.022,11.5],
      [-1.851,2.831,11.497],
      [-1.77,2.782,11.545],
      [-3.351,0.111,11.483],
      [-3.441,0.162,11.431],
      [-3.551,-0.029,11.428],
      [1.664,-2.965,13.259],
      [-3.45,-0.084,11.486],
      [-3.45,-0.084,13.197],
    ],
    faces: [
      [4,6,8],
      [8,7,0],
      [3,1,2],
      [6,4,5],
      [3,0,9],
      [1,3,9],
      [3,4,8],
      [0,3,8],
      [11,12,10],
      [7,8,11],
      [11,10,7],
      [14,6,5],
      [6,14,13],
      [14,5,4],
      [4,15,14],
      [2,17,3],
      [16,3,17],
      [18,2,1],
      [2,18,17],
      [7,10,19],
      [19,0,7],
      [18,1,9],
      [9,20,18],
      [20,9,0],
      [20,19,21],
      [19,20,0],
      [6,13,8],
      [11,8,13],
      [16,4,3],
      [4,16,15],
      [21,11,20],
      [11,21,12],
      [17,18,16],
      [13,14,15],
      [20,16,18],
      [11,13,15],
      [16,20,11],
      [11,15,16],
      [19,10,12],
      [12,21,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.74,3.01],[-3.55,-0.04]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.75,0.72],[3.94,5.65,0.65],[6.66,8.36,0.65],[9.37,11.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.72,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-179-amsterdam",
  name: "Prinsengracht 179",
  description: "De gevel aan de waterzijde is circa 3,55 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01994/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
