// Nieuwe Achtergracht 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170302",
  origin: [122353.68,486207.95],
  groundHeight: 43.962,
  groundSamplePoints: [[1.817,-6.25],[0.089,-6.763],[3.546,-5.738],[2.116,-7.257]],
  groundNapM: 0.972,
  parts: [
  {
    vertices: [
      [-4.921,3.924,-0.55],
      [2.035,5.982,-0.55],
      [4.886,-3.928,-0.55],
      [-2.027,-5.979,-0.55],
      [2.035,5.982,14.669],
      [-4.921,3.924,14.649],
      [4.886,-3.928,14.759],
      [-2.027,-5.979,14.739],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.023,-5.981],[4.89,-3.931]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.73,0.65],[6.74,8.51,0.65],[9.52,11.28,0.65],[12.29,14.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.7,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-55-amsterdam",
  name: "Nieuwe Achtergracht 55",
  description: "De gevel aan de waterzijde is circa 7,21 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02353/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
