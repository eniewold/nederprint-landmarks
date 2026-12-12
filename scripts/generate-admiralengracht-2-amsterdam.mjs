// Admiralengracht 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012125509",
  origin: [118994.44,486469.96],
  groundHeight: 45.077,
  groundSamplePoints: [[-6.005,-0.046],[-6.125,1.173],[-5.885,-1.264],[-7.05,-0.149]],
  groundNapM: 2.087,
  parts: [
  {
    vertices: [
      [4.183,3.438,-0.55],
      [4.838,-2.551,-0.55],
      [-3.1,-3.421,-0.55],
      [-4.42,-2.358,-0.55],
      [-4.902,2.514,-0.55],
      [1.872,3.186,-0.55],
      [0.819,3.08,-0.55],
      [1.668,-2.899,-0.55],
      [0.819,3.08,15.357],
      [0.819,3.08,12.812],
      [-4.902,2.514,15.34],
      [1.668,-2.899,15.322],
      [1.668,-2.899,12.975],
      [-3.1,-3.421,15.307],
      [-4.42,-2.358,15.311],
      [1.872,3.186,12.806],
      [4.838,-2.551,12.954],
      [4.183,3.438,12.79],
    ],
    faces: [
      [6,3,4],
      [5,0,1],
      [6,7,2],
      [3,6,2],
      [7,5,1],
      [5,7,6],
      [4,10,9],
      [9,6,4],
      [8,9,10],
      [9,8,12],
      [11,12,8],
      [12,2,7],
      [12,11,13],
      [2,12,13],
      [14,4,3],
      [4,14,10],
      [13,3,2],
      [3,13,14],
      [6,9,15],
      [15,5,6],
      [0,17,1],
      [16,1,17],
      [5,15,17],
      [17,0,5],
      [16,7,1],
      [7,16,12],
      [8,10,14],
      [13,11,8],
      [8,14,13],
      [15,9,12],
      [16,17,15],
      [15,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.902,2.524],[-4.421,-2.35]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.89,0.72],[4.08,5.96,0.65],[6.97,8.86,0.65],[9.87,11.75,0.65],[12.76,14.64,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.28,
    sill: false,
    ledge: 3.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-2-amsterdam",
  name: "Admiralengracht 2",
  description: "De gevel aan de waterzijde is circa 4,9 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01126/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
