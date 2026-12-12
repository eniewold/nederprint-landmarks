// Peter Wotkehof 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239008",
  origin: [128246.69,485701.33],
  groundHeight: 43.22,
  groundSamplePoints: [[0.67,4.46],[-4.379,-1.09]],
  groundNapM: 0.23,
  parts: [
  {
    vertices: [
      [-5.322,1.591,-0.55],
      [-2.091,5.142,-0.55],
      [5.325,-1.597,-0.55],
      [2.088,-5.162,-0.55],
      [3.721,-0.14,-0.55],
      [1.652,-4.763,-0.55],
      [1.851,-4.564,13.185],
      [1.851,-4.564,7.525],
      [-0.21,-2.616,7.093],
      [-0.21,-2.616,13.241],
      [1.652,-4.763,13.188],
      [1.652,-4.763,7.503],
      [2.088,-5.162,7.594],
      [-5.322,1.591,13.376],
      [3.721,-0.14,7.59],
      [3.721,-0.14,13.172],
      [-2.091,5.142,13.329],
      [5.325,-1.597,7.923],
    ],
    faces: [
      [5,2,3],
      [4,0,1],
      [2,5,4],
      [0,4,5],
      [8,9,7],
      [6,7,9],
      [7,6,10],
      [10,11,7],
      [11,5,3],
      [3,12,11],
      [11,0,5],
      [11,10,13],
      [0,11,13],
      [9,8,14],
      [14,15,9],
      [1,16,14],
      [14,4,1],
      [15,14,16],
      [16,1,0],
      [0,13,16],
      [2,17,12],
      [12,3,2],
      [4,14,2],
      [17,2,14],
      [9,15,16],
      [10,6,9],
      [9,16,13],
      [13,10,9],
      [11,12,7],
      [14,8,7],
      [17,7,12],
      [17,14,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.092,5.146],[-5.322,1.596]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.42,0.72],[4.61,6.71,0.65],[7.72,9.82,0.65],[10.83,12.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.29,
    sill: false,
    ledge: 3.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-3-amsterdam",
  name: "Peter Wotkehof 3",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000541/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
