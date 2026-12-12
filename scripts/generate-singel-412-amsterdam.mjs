// Singel 412 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177382",
  origin: [120961.91,486875.33],
  groundHeight: 44.571,
  groundSamplePoints: [[4.569,0.124],[4.784,-0.876],[4.354,1.124],[5.596,0.345]],
  groundNapM: 1.581,
  parts: [
  {
    vertices: [
      [-2.987,2.424,-0.55],
      [-2.894,3.312,-0.55],
      [0.647,2.946,-0.55],
      [0.556,2.058,-0.55],
      [2.819,1.825,-0.55],
      [3.679,-2.175,-0.55],
      [-2.345,-3.187,-0.55],
      [-2.699,-0.085,-0.55],
      [3.138,0.341,-0.55],
      [0.556,2.058,10.975],
      [0.647,2.946,9.594],
      [2.819,1.825,11.362],
      [-2.894,3.312,8.989],
      [-2.987,2.424,10.371],
      [-2.699,-0.085,14.28],
      [-2.345,-3.187,10.143],
      [3.679,-2.175,10.27],
      [3.138,0.341,13.676],
    ],
    faces: [
      [8,6,7],
      [3,0,1],
      [1,2,3],
      [3,4,8],
      [6,8,5],
      [0,3,7],
      [3,8,7],
      [2,10,3],
      [9,3,10],
      [3,9,4],
      [11,4,9],
      [12,1,0],
      [0,13,12],
      [1,12,2],
      [10,2,12],
      [13,0,7],
      [7,14,13],
      [15,6,5],
      [5,16,15],
      [15,7,6],
      [7,15,14],
      [4,11,8],
      [17,8,11],
      [8,17,16],
      [16,5,8],
      [13,14,9],
      [10,12,13],
      [17,11,9],
      [9,10,13],
      [17,9,14],
      [15,17,14],
      [17,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.68,-2.16],[2.819,1.84]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.16,0.72],[5.24,7.56,0.58],[8.46,10.78,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.42,
    sill: true,
    ledge: 4.68,
    top: {"center":2.05,"width":3.01,"peak":13.81,"eave":11.27,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-412-amsterdam",
  name: "Singel 412",
  description: "De gevel aan de waterzijde is circa 4,09 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00585/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
