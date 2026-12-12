// Da Costakade 201 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160351",
  origin: [120085.6,486672.84],
  groundHeight: 43.86,
  groundSamplePoints: [[-4.203,-1.88],[-3.615,-3.224],[-4.791,-0.536],[-5.165,-2.3]],
  groundNapM: 0.87,
  parts: [
  {
    vertices: [
      [1.811,4.057,-0.55],
      [2.319,2.926,-0.55],
      [4.163,-1.317,-0.55],
      [-1.791,-4.015,-0.55],
      [-2.0,-3.509,-0.55],
      [-2.071,-3.551,-0.55],
      [-2.164,-3.328,-0.55],
      [-2.091,-3.325,-0.55],
      [-3.967,1.438,-0.55],
      [1.187,-2.666,-0.55],
      [-1.111,2.733,-0.55],
      [2.319,2.926,13.495],
      [1.811,4.057,13.522],
      [-1.111,2.733,17.035],
      [4.163,-1.317,13.457],
      [-2.071,-3.551,13.31],
      [-2.0,-3.509,13.399],
      [-1.791,-4.015,13.394],
      [1.187,-2.666,17.035],
      [-2.091,-3.325,13.387],
      [-2.164,-3.328,13.311],
      [-3.967,1.438,13.541],
    ],
    faces: [
      [9,1,2],
      [9,3,4],
      [7,5,6],
      [7,8,10],
      [1,10,0],
      [7,9,4],
      [5,7,4],
      [1,9,10],
      [10,9,7],
      [0,12,11],
      [11,1,0],
      [10,13,12],
      [12,0,10],
      [1,11,14],
      [14,2,1],
      [15,5,4],
      [4,16,15],
      [17,4,3],
      [4,17,16],
      [17,3,9],
      [9,18,17],
      [14,9,2],
      [9,14,18],
      [6,20,7],
      [19,7,20],
      [19,8,7],
      [8,19,21],
      [8,21,10],
      [13,10,21],
      [15,6,5],
      [6,15,20],
      [12,13,11],
      [14,11,13],
      [18,14,13],
      [20,15,16],
      [16,17,18],
      [18,13,21],
      [19,20,16],
      [19,18,21],
      [18,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.141,1.349],[-1.791,-4.027]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,4.09,0.72],[4.61,6.79,0.58],[7.97,10.15,0.58],[11.08,13.26,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.89,
    sill: true,
    ledge: 4.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-201-amsterdam",
  name: "Da Costakade 201",
  description: "De gevel aan de waterzijde is circa 5,87 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00737/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
