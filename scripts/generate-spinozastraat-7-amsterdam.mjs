// Spinozastraat 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170293",
  origin: [122451.21,485995.65],
  groundHeight: 43.729,
  groundSamplePoints: [[2.313,-6.974],[3.782,-6.486],[0.845,-7.463],[2.645,-7.971]],
  groundNapM: 0.739,
  parts: [
  {
    vertices: [
      [-4.833,4.724,-0.55],
      [1.04,6.674,-0.55],
      [4.82,-4.712,-0.55],
      [-1.053,-6.668,-0.55],
      [2.013,-5.647,-0.55],
      [-1.739,5.751,-0.55],
      [-1.739,5.751,19.668],
      [-4.833,4.724,16.534],
      [1.04,6.674,16.861],
      [4.82,-4.712,16.711],
      [-1.053,-6.668,16.442],
      [2.013,-5.647,19.547],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [10,0,3],
      [0,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [6,7,11],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.05,-6.671],[4.824,-4.716]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.78,0.72],[4.86,7.11,0.58],[8.01,10.25,0.58],[11.15,13.39,0.58],[14.29,16.53,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.17,
    sill: true,
    ledge: 4.3,
    top: {"center":3.1,"width":5.11,"peak":19.56,"eave":17.02,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.83,4.72],[-1.05,-6.671]],
    margin: 0.71,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.72,0.58],[4.8,7.0,0.58],[7.9,10.1,0.58],[11.0,13.19,0.58],[14.09,16.29,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "spinozastraat-7-amsterdam",
  name: "Spinozastraat 7",
  description: "De gevel aan de waterzijde is circa 6,19 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03490/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
