// Da Costakade 35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152464",
  origin: [119995.3,487268.38],
  groundHeight: 43.773,
  groundSamplePoints: [[-7.268,2.948],[-6.72,4.314],[-7.816,1.582],[-8.243,3.339]],
  groundNapM: 0.783,
  parts: [
  {
    vertices: [
      [-7.111,-0.291,-0.55],
      [-4.918,5.174,-0.55],
      [7.113,0.282,-0.55],
      [4.927,-5.186,-0.55],
      [-2.051,4.008,-0.55],
      [6.079,0.703,-0.55],
      [3.891,-4.764,-0.55],
      [-6.139,-0.686,-0.55],
      [-4.918,5.174,15.724],
      [-7.111,-0.291,15.719],
      [-6.139,-0.686,15.675],
      [4.927,-5.186,15.856],
      [7.113,0.282,15.779],
      [3.891,-4.764,16.362],
      [3.891,-4.764,15.978],
      [6.079,0.703,15.901],
      [6.079,0.703,16.185],
      [-2.116,3.754,16.052],
      [-2.116,3.754,15.593],
      [-6.139,-0.686,16.187],
      [-2.051,4.008,16.043],
      [-2.051,4.008,15.595],
    ],
    faces: [
      [6,2,3],
      [4,7,1],
      [7,0,1],
      [2,6,5],
      [7,4,6],
      [5,6,4],
      [9,1,0],
      [1,9,8],
      [10,0,7],
      [0,10,9],
      [2,12,3],
      [11,3,12],
      [15,16,14],
      [13,14,16],
      [5,15,12],
      [12,2,5],
      [17,18,10],
      [10,19,17],
      [10,7,6],
      [14,13,19],
      [14,10,6],
      [10,14,19],
      [20,21,18],
      [18,17,20],
      [1,8,21],
      [21,4,1],
      [21,20,15],
      [5,4,21],
      [16,15,20],
      [15,5,21],
      [11,6,3],
      [6,11,14],
      [10,18,8],
      [8,9,10],
      [21,8,18],
      [19,13,17],
      [16,20,17],
      [16,17,13],
      [12,15,14],
      [14,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.919,5.178],[-7.111,-0.287]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.12,0.65],[7.13,9.09,0.65],[10.1,12.06,0.65],[13.07,15.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.67,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-35-amsterdam",
  name: "Da Costakade 35",
  description: "De gevel aan de waterzijde is circa 5,89 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track65_Sphere_00031/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
