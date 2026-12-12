// Spinozastraat 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180928",
  origin: [122457.08,485997.6],
  groundHeight: 43.767,
  groundSamplePoints: [[2.317,-6.97],[3.786,-6.481],[0.849,-7.458],[2.649,-7.966]],
  groundNapM: 0.777,
  parts: [
  {
    vertices: [
      [-4.83,4.724,-0.55],
      [1.045,6.675,-0.55],
      [4.825,-4.709,-0.55],
      [-1.05,-6.662,-0.55],
      [-2.005,5.662,-0.55],
      [1.755,-5.729,-0.55],
      [1.045,6.675,16.591],
      [-2.005,5.662,19.639],
      [4.825,-4.709,16.399],
      [-4.83,4.724,16.693],
      [-1.05,-6.662,16.543],
      [1.755,-5.729,19.467],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [10,0,3],
      [0,10,9],
      [8,5,2],
      [5,8,11],
      [10,3,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [7,9,11],
      [10,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.046,-6.666],[4.828,-4.712]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.75,0.72],[4.83,7.04,0.58],[7.94,10.16,0.58],[11.06,13.27,0.58],[14.17,16.38,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.02,
    sill: true,
    ledge: 4.27,
    top: {"center":3.1,"width":5.11,"peak":19.41,"eave":16.87,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "spinozastraat-9-amsterdam",
  name: "Spinozastraat 9",
  description: "De gevel aan de waterzijde is circa 6,19 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03489/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
