// Hobbemakade 90 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138651",
  origin: [120831.08,485002.64],
  groundHeight: 44.199,
  groundSamplePoints: [[6.184,1.796],[6.197,3.571],[6.17,0.021],[6.147,-1.185]],
  groundNapM: 1.209,
  parts: [
  {
    vertices: [
      [4.807,-1.758,-0.55],
      [5.553,-2.525,-0.55],
      [5.531,-5.324,-0.55],
      [-5.55,-5.176,-0.55],
      [-5.535,-2.105,-0.55],
      [-4.494,-2.09,-0.55],
      [-4.503,2.599,-0.55],
      [-5.525,3.334,-0.55],
      [-5.501,5.465,-0.55],
      [4.861,5.341,-0.55],
      [4.861,5.341,15.703],
      [-5.501,5.465,15.729],
      [-5.525,3.334,15.719],
      [-4.503,2.599,15.713],
      [-4.494,-2.09,15.69],
      [-5.535,-2.105,15.693],
      [-5.55,-5.176,15.678],
      [5.531,-5.324,15.65],
      [5.553,-2.525,15.663],
      [4.807,-1.758,15.669],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [6,7,8],
      [6,9,0],
      [3,5,2],
      [9,6,8],
      [0,2,5],
      [5,6,0],
      [8,11,10],
      [10,9,8],
      [12,8,7],
      [8,12,11],
      [13,7,6],
      [7,13,12],
      [14,6,5],
      [6,14,13],
      [4,15,14],
      [14,5,4],
      [17,3,2],
      [3,17,16],
      [16,4,3],
      [4,16,15],
      [0,19,18],
      [18,1,0],
      [1,18,17],
      [17,2,1],
      [9,10,19],
      [19,0,9],
      [17,18,19],
      [15,16,14],
      [11,12,13],
      [19,10,13],
      [17,14,16],
      [11,13,10],
      [14,17,19],
      [19,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.78,-5.263],[4.861,5.316]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.96,0.72],[4.15,6.1,0.65],[7.11,9.06,0.65],[10.07,12.02,0.65],[13.03,14.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.62,
    sill: false,
    ledge: 3.48,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-90-amsterdam",
  name: "Hobbemakade 90",
  description: "De gevel aan de waterzijde is circa 10,58 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_09-44-59_02254/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
