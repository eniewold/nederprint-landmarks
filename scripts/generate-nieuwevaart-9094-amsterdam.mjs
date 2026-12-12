// Nieuwevaart 90–94 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181713",
  origin: [122808.54,487031.01],
  groundHeight: 43.754,
  groundSamplePoints: [[5.15,6.662],[6.421,5.931],[3.879,7.394],[5.674,7.573]],
  groundNapM: 0.764,
  parts: [
  {
    vertices: [
      [-6.939,-3.857,-0.55],
      [1.899,6.9,-0.55],
      [2.02,6.832,-0.55],
      [2.07,6.919,-0.55],
      [7.05,4.154,-0.55],
      [7.02,4.04,-0.55],
      [-2.165,-7.177,-0.55],
      [-1.352,2.957,-0.55],
      [3.087,-0.764,-0.55],
      [3.087,-0.764,15.923],
      [3.087,-0.764,15.253],
      [7.02,4.04,15.971],
      [7.05,4.154,15.973],
      [2.07,6.919,16.018],
      [-2.165,-7.177,15.143],
      [2.02,6.832,16.017],
      [1.899,6.9,16.018],
      [-1.352,2.957,15.271],
      [-1.352,2.957,15.978],
      [-6.939,-3.857,15.154],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [2,5,8],
      [7,6,0],
      [8,7,2],
      [5,2,4],
      [6,7,8],
      [5,11,10],
      [10,8,5],
      [9,10,11],
      [3,13,12],
      [12,4,3],
      [8,10,14],
      [14,6,8],
      [15,3,2],
      [3,15,13],
      [4,12,11],
      [11,5,4],
      [17,1,7],
      [17,18,16],
      [1,17,16],
      [1,16,15],
      [15,2,1],
      [14,0,6],
      [0,14,19],
      [9,17,10],
      [17,9,18],
      [19,7,0],
      [7,19,17],
      [15,16,18],
      [12,13,15],
      [9,11,15],
      [15,18,9],
      [12,15,11],
      [14,10,17],
      [17,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.019,4.029],[1.934,6.956]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,6.23,0.65],[7.24,9.25,0.65],[10.26,12.27,0.65],[13.28,15.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.94,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwevaart-9094-amsterdam",
  name: "Nieuwevaart 90–94",
  description: "De gevel aan de waterzijde is circa 5,87 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00154/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
