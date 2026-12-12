// Wittenburgerkade 47–57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170331",
  origin: [123152.33,487125.67],
  groundHeight: 43.623,
  groundSamplePoints: [[-5.214,4.893],[-8.14,1.963],[-2.288,7.823],[-5.957,5.635]],
  groundNapM: 0.633,
  parts: [
  {
    vertices: [
      [-10.064,-1.956,-0.55],
      [-9.83,-1.724,-0.55],
      [-9.875,-1.675,-0.55],
      [1.594,9.809,-0.55],
      [10.413,1.005,-0.55],
      [6.504,-2.922,-0.55],
      [5.508,-1.93,-0.55],
      [-2.237,-9.756,-0.55],
      [10.413,1.005,14.622],
      [1.594,9.809,14.606],
      [6.504,-2.922,14.625],
      [5.508,-1.93,14.623],
      [-9.875,-1.675,14.616],
      [-9.83,-1.724,14.616],
      [-2.237,-9.756,14.63],
      [-10.064,-1.956,14.616],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [1,7,0],
      [4,6,3],
      [7,1,6],
      [1,3,6],
      [3,9,4],
      [8,4,9],
      [4,8,5],
      [10,5,8],
      [11,6,5],
      [5,10,11],
      [9,3,2],
      [2,12,9],
      [12,2,1],
      [1,13,12],
      [6,11,7],
      [14,7,11],
      [15,0,7],
      [7,14,15],
      [0,15,13],
      [13,1,0],
      [9,12,13],
      [10,8,11],
      [15,14,13],
      [9,11,8],
      [11,13,14],
      [11,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.593,9.799],[-10.111,-1.921]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.75,0.72],[3.94,5.68,0.65],[6.69,8.43,0.65],[9.44,11.18,0.65],[12.19,13.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.57,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "wittenburgerkade-4757-amsterdam",
  name: "Wittenburgerkade 47–57",
  description: "De gevel aan de waterzijde is circa 16,56 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01218/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
