// Vlakkerweg 119–127 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012121787",
  origin: [121790.3,490892.57],
  groundHeight: 44.632,
  groundSamplePoints: [[4.466,5.725],[7.329,3.486],[5.112,6.552],[7.975,4.313]],
  groundNapM: 1.642,
  parts: [
  {
    vertices: [
      [9.358,0.178,-0.55],
      [2.576,-8.492,-0.55],
      [-0.568,-6.016,-0.55],
      [-1.642,-7.354,-0.55],
      [-6.681,-3.43,-0.55],
      [-5.594,-2.074,-0.55],
      [-8.85,0.471,-0.55],
      [-2.095,9.133,-0.55],
      [-1.642,-7.354,8.479],
      [-0.568,-6.016,8.477],
      [-8.85,0.471,8.503],
      [-5.594,-2.074,8.493],
      [-2.095,9.133,8.49],
      [2.576,-8.492,8.466],
      [9.358,0.178,8.454],
      [-6.681,-3.43,8.495],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [5,0,2],
      [3,5,2],
      [0,5,7],
      [2,9,3],
      [8,3,9],
      [11,6,5],
      [6,11,10],
      [12,7,6],
      [6,10,12],
      [0,14,1],
      [13,1,14],
      [13,2,1],
      [2,13,9],
      [11,5,4],
      [4,15,11],
      [8,4,3],
      [4,8,15],
      [7,12,14],
      [14,0,7],
      [9,13,14],
      [15,8,11],
      [12,10,11],
      [9,14,11],
      [9,11,8],
      [12,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.36,0.184],[-2.092,9.139]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,2.87,0.72],[4.06,5.56,0.65],[6.57,8.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.42,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "vlakkerweg-119127-amsterdam",
  name: "Vlakkerweg 119–127",
  description: "De gevel aan de waterzijde is circa 14,54 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00755/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
