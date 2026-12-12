// Amstel 272 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171611",
  origin: [121920.8,486246.88],
  groundHeight: 44.001,
  groundSamplePoints: [[11.468,3.374],[11.064,4.716],[11.871,2.032],[12.473,3.677]],
  groundNapM: 1.011,
  parts: [
  {
    vertices: [
      [-9.134,-5.802,-0.55],
      [-10.768,-0.041,-0.55],
      [9.367,5.67,-0.55],
      [10.982,0.302,-0.55],
      [-2.353,-3.744,-0.55],
      [-4.895,1.624,-0.55],
      [-2.07,2.425,-0.55],
      [-1.061,-3.352,-0.55],
      [-2.07,2.425,14.426],
      [-2.07,2.425,13.965],
      [-1.061,-3.352,13.949],
      [-1.061,-3.352,14.321],
      [10.982,0.302,13.971],
      [9.367,5.67,14.091],
      [-2.353,-3.744,13.963],
      [-2.353,-3.744,5.726],
      [-10.768,-0.041,5.745],
      [-9.134,-5.802,5.74],
      [-4.895,1.624,5.733],
      [-4.895,1.624,13.995],
      [-2.591,-0.605,13.968],
      [-2.591,-0.605,5.728],
    ],
    faces: [
      [5,0,1],
      [6,2,3],
      [6,4,5],
      [0,5,4],
      [7,6,3],
      [4,6,7],
      [11,9,10],
      [9,11,8],
      [10,7,3],
      [10,12,11],
      [12,10,3],
      [9,8,13],
      [2,6,9],
      [9,13,2],
      [15,4,7],
      [15,10,14],
      [10,15,7],
      [2,13,12],
      [12,3,2],
      [17,1,0],
      [1,17,16],
      [1,16,18],
      [18,5,1],
      [18,19,9],
      [6,5,18],
      [18,9,6],
      [15,0,4],
      [0,15,17],
      [14,21,15],
      [21,14,20],
      [20,18,21],
      [18,20,19],
      [8,11,12],
      [12,13,8],
      [14,10,20],
      [9,19,20],
      [9,20,10],
      [17,15,21],
      [18,16,17],
      [17,21,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[10.982,0.302],[9.368,5.669]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.31,0.72],[4.5,6.77,0.65],[7.78,10.05,0.65],[11.06,13.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.97,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-272-amsterdam",
  name: "Amstel 272",
  description: "De gevel aan de waterzijde is circa 5,6 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01266/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
