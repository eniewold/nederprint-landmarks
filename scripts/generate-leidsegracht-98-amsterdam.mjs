// Leidsegracht 98 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253916",
  origin: [120527.9,486556.71],
  groundHeight: 44.002,
  groundSamplePoints: [[4.246,-7.632],[3.596,-7.992],[4.895,-7.271],[4.755,-8.55]],
  groundNapM: 1.012,
  parts: [
  {
    vertices: [
      [-4.794,4.97,-0.55],
      [-2.802,6.079,-0.55],
      [-3.28,6.958,-0.55],
      [-2.319,7.491,-0.55],
      [4.89,-5.734,-0.55],
      [2.292,-7.177,-0.55],
      [-0.936,-1.394,-0.55],
      [-1.023,-1.444,-0.55],
      [-0.936,-1.394,10.346],
      [2.292,-7.177,10.345],
      [-1.023,-1.444,10.335],
      [-4.794,4.97,10.317],
      [4.89,-5.734,10.684],
      [-2.319,7.491,10.703],
      [-3.28,6.958,10.578],
      [-2.802,6.079,10.577],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [6,7,0],
      [6,3,4],
      [6,0,1],
      [3,6,1],
      [9,6,5],
      [6,9,8],
      [10,7,6],
      [6,8,10],
      [11,0,7],
      [7,10,11],
      [3,13,12],
      [12,4,3],
      [9,5,4],
      [4,12,9],
      [2,14,3],
      [13,3,14],
      [15,2,1],
      [2,15,14],
      [0,11,1],
      [15,1,11],
      [13,14,15],
      [9,12,8],
      [11,10,8],
      [12,13,8],
      [15,11,8],
      [15,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.291,-7.173],[4.889,-5.73]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.25,0.72],[4.44,6.59,0.65],[7.6,9.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.39,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-98-amsterdam",
  name: "Leidsegracht 98",
  description: "De gevel aan de waterzijde is circa 2,97 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track06_Sphere_00762/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
